var It=Object.defineProperty;var zt=(u,e,s)=>e in u?It(u,e,{enumerable:!0,configurable:!0,writable:!0,value:s}):u[e]=s;var n=(u,e,s)=>zt(u,typeof e!="symbol"?e+"":e,s);import{M as x,O as Ft,B as Se,F as ot,S as ee,U as ze,V as J,W as be,H as Pe,N as _t,C as Mt,R as Gt,a as Ut,b as Ot,L as Wt,c as Ht,d as Vt,A as St,e as Nt,f as qt,g as Xt,h as N,i as M,j as Oe,k as me,l as ae,D as $t,P as je,m as ne,n as Ke,o as Yt,p as Qt,q as Tt,r as jt,s as Fe,t as ke,u as Kt,v as nt,w as Jt,x as rt,y as lt,z as Zt,E as Ct,G as _e,Q as Re,I as Ae,J as he,K as b,T as we,X as T,Y as E,Z as re,_ as z,$ as pe,a0 as Ge,a1 as Je,a2 as Ue,a3 as ge,a4 as kt,a5 as Be,a6 as Pt,a7 as es,a8 as ts,a9 as Ze,aa as ct,ab as ss,ac as is,ad as ht,ae as as,af as os,ag as ns,ah as rs,ai as ls}from"./three-Dc8A54-_.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))t(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&t(o)}).observe(document,{childList:!0,subtree:!0});function s(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function t(i){if(i.ep)return;i.ep=!0;const a=s(i);fetch(i.href,a)}})();const Rt={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Te{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const cs=new Ft(-1,1,1,-1,0,1);class hs extends Se{constructor(){super(),this.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ot([0,2,0,0,2,0],2))}}const us=new hs;class et{constructor(e){this._mesh=new x(us,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,cs)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Ye extends Te{constructor(e,s){super(),this.textureID=s!==void 0?s:"tDiffuse",e instanceof ee?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ze.clone(e.uniforms),this.material=new ee({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new et(this.material)}render(e,s,t){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=t.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(s),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class ut extends Te{constructor(e,s){super(),this.scene=e,this.camera=s,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,s,t){const i=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let o,r;this.inverse?(o=0,r=1):(o=1,r=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),a.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),a.buffers.stencil.setClear(r),a.buffers.stencil.setLocked(!0),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(s),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(i.EQUAL,1,4294967295),a.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),a.buffers.stencil.setLocked(!0)}}class ds extends Te{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class ms{constructor(e,s){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),s===void 0){const t=e.getSize(new J);this._width=t.width,this._height=t.height,s=new be(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Pe}),s.texture.name="EffectComposer.rt1"}else this._width=s.width,this._height=s.height;this.renderTarget1=s,this.renderTarget2=s.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ye(Rt),this.copyPass.material.blending=_t,this.clock=new Mt}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,s){this.passes.splice(s,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const s=this.passes.indexOf(e);s!==-1&&this.passes.splice(s,1)}isLastEnabledPass(e){for(let s=e+1;s<this.passes.length;s++)if(this.passes[s].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const s=this.renderer.getRenderTarget();let t=!1;for(let i=0,a=this.passes.length;i<a;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,t),o.needsSwap){if(t){const r=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}ut!==void 0&&(o instanceof ut?t=!0:o instanceof ds&&(t=!1))}}this.renderer.setRenderTarget(s)}reset(e){if(e===void 0){const s=this.renderer.getSize(new J);this._pixelRatio=this.renderer.getPixelRatio(),this._width=s.width,this._height=s.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,s){this._width=e,this._height=s;const t=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(t,i),this.renderTarget2.setSize(t,i);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(t,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const ps={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class fs extends Te{constructor(){super();const e=ps;this.uniforms=ze.clone(e.uniforms),this.material=new Gt({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new et(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,s,t){this.uniforms.tDiffuse.value=t.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ut.getTransfer(this._outputColorSpace)===Ot&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Wt?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ht?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Vt?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===St?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Nt?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===qt?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Xt&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(s),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class gs extends Te{constructor(e,s,t=null,i=null,a=null){super(),this.scene=e,this.camera=s,this.overrideMaterial=t,this.clearColor=i,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new N}render(e,s,t){const i=e.autoClear;e.autoClear=!1;let a,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:t),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}}const vs={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new N(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class xe extends Te{constructor(e,s,t,i){super(),this.strength=s!==void 0?s:1,this.radius=t,this.threshold=i,this.resolution=e!==void 0?new J(e.x,e.y):new J(256,256),this.clearColor=new N(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new be(a,o,{type:Pe}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let m=0;m<this.nMips;m++){const d=new be(a,o,{type:Pe});d.texture.name="UnrealBloomPass.h"+m,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const p=new be(a,o,{type:Pe});p.texture.name="UnrealBloomPass.v"+m,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),a=Math.round(a/2),o=Math.round(o/2)}const r=vs;this.highPassUniforms=ze.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ee({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];a=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let m=0;m<this.nMips;m++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[m])),this.separableBlurMaterials[m].uniforms.invSize.value=new J(1/a,1/o),a=Math.round(a/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=s,this.compositeMaterial.uniforms.bloomRadius.value=.1;const h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new M(1,1,1),new M(1,1,1),new M(1,1,1),new M(1,1,1),new M(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const c=Rt;this.copyUniforms=ze.clone(c.uniforms),this.blendMaterial=new ee({uniforms:this.copyUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader,blending:Oe,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new N,this.oldClearAlpha=1,this.basic=new me,this.fsQuad=new et(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,s){let t=Math.round(e/2),i=Math.round(s/2);this.renderTargetBright.setSize(t,i);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(t,i),this.renderTargetsVertical[a].setSize(t,i),this.separableBlurMaterials[a].uniforms.invSize.value=new J(1/t,1/i),t=Math.round(t/2),i=Math.round(i/2)}render(e,s,t,i,a){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),a&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=t.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=t.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let r=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[l].uniforms.direction.value=xe.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=xe.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),r=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeparableBlurMaterial(e){const s=[];for(let t=0;t<e;t++)s.push(.39894*Math.exp(-.5*t*t/(e*e))/e);return new ee({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new J(.5,.5)},direction:{value:new J(.5,.5)},gaussianCoefficients:{value:s}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new ee({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}xe.BlurDirectionX=new J(1,0);xe.BlurDirectionY=new J(0,1);const ws={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new J(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		// FXAA algorithm from NVIDIA, C# implementation by Jasper Flick, GLSL port by Dave Hoskins
		// http://developer.download.nvidia.com/assets/gamedev/files/sdk/11/FXAA_WhitePaper.pdf
		// https://catlikecoding.com/unity/tutorials/advanced-rendering/fxaa/

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;
			
			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {
				
				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );
			
		}`};class ys{constructor(){n(this,"ctx",null);n(this,"masterGain",null);n(this,"sprayGain",null);n(this,"sprayFilterLow",null);n(this,"sprayFilterHigh",null);n(this,"turboLfoGain",null);n(this,"breezeGain",null);n(this,"noiseBuffer",null);n(this,"volume",.8);n(this,"userMuted",!1);n(this,"adMuted",!1);n(this,"portalMuted",!1);n(this,"hiddenMuted",!1);n(this,"initialized",!1)}unlock(){if(this.initialized){this.ctx?.state==="suspended"&&this.ctx.resume();return}const e=window.AudioContext||window.webkitAudioContext;if(e)try{const s=new e;this.ctx=s;const t=s.createGain();t.gain.value=this.effectiveVolume(),t.connect(s.destination),this.masterGain=t;const i=Math.floor(s.sampleRate*2.5),a=s.createBuffer(1,i,s.sampleRate),o=a.getChannelData(0);let r=0,l=0,h=0,c=0,m=0,d=0,p=0;for(let F=0;F<i;F++){const D=Math.random()*2-1;r=.99886*r+D*.0555179,l=.99332*l+D*.0750759,h=.969*h+D*.153852,c=.8665*c+D*.3104856,m=.55*m+D*.5329522,d=-.7616*d-D*.016898,o[F]=(r+l+h+c+m+d+p+D*.5362)*.09,p=D*.115926}this.noiseBuffer=a;const g=s.createBufferSource();g.buffer=a,g.loop=!0;const v=s.createBiquadFilter();v.type="bandpass",v.frequency.value=1100,v.Q.value=.7;const y=s.createBiquadFilter();y.type="highpass",y.frequency.value=1800;const S=s.createGain();S.gain.value=1e-4;const P=s.createOscillator();P.type="sine",P.frequency.value=24;const B=s.createGain();B.gain.value=0,P.connect(B),B.connect(S.gain),P.start(),g.connect(v),v.connect(y),y.connect(S),S.connect(t),g.start(),this.sprayGain=S,this.sprayFilterLow=v,this.sprayFilterHigh=y,this.turboLfoGain=B;const O=s.createBufferSource();O.buffer=a,O.loop=!0;const L=s.createBiquadFilter();L.type="lowpass",L.frequency.value=280;const G=s.createGain();G.gain.value=.08,O.connect(L),L.connect(G),G.connect(t),O.start(),this.breezeGain=G,this.initialized=!0}catch{}}effectiveVolume(){return this.userMuted||this.adMuted||this.portalMuted||this.hiddenMuted?0:this.volume}setVolume(e){this.volume=Math.max(0,Math.min(1,e)),this.applyGain()}setUserMuted(e){this.userMuted=e,this.applyGain()}setAdMuted(e){this.adMuted=e,this.applyGain()}setPortalMuted(e){this.portalMuted=e,this.applyGain()}setHiddenMuted(e){this.hiddenMuted=e,this.applyGain()}applyGain(){!this.masterGain||!this.ctx||this.masterGain.gain.setTargetAtTime(this.effectiveVolume(),this.ctx.currentTime,.03)}updateSpray(e,s,t,i,a){if(!this.ctx||!this.sprayGain||!this.sprayFilterLow||!this.sprayFilterHigh||!this.turboLfoGain)return;const o=this.ctx.currentTime;if(!e){this.sprayGain.gain.setTargetAtTime(1e-4,o,.05),this.turboLfoGain.gain.setTargetAtTime(0,o,.04);return}let r=1600,l=1100,h=t?.34:.16,c=0;s==="foam"?(r=t?980:760,l=620,h=t?.28:.14):s==="turbo"?(r=t?2250:1750,l=1400,h=t?.42:.22,c=.09):s==="polish"?(r=t?640:420,l=320,h=t?.2:.05):t?i==="metal"||i==="glass"?(r=2650,l=1650):i==="ceramic"||i==="stone"?(r=1850,l=1100):(r=1150,l=720):(r=2100,l=1550),a&&(r*=1.18,h*=1.18),this.sprayFilterLow.frequency.setTargetAtTime(r,o,.04),this.sprayFilterHigh.frequency.setTargetAtTime(l,o,.04),this.sprayGain.gain.setTargetAtTime(h,o,.035),this.turboLfoGain.gain.setTargetAtTime(c,o,.04),this.breezeGain&&this.breezeGain.gain.setTargetAtTime(.05,o,.2)}playClick(){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const e=this.ctx.currentTime,s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const t=this.ctx.createBiquadFilter();t.type="bandpass",t.frequency.value=2600,t.Q.value=3.2;const i=this.ctx.createGain();i.gain.setValueAtTime(.22,e),i.gain.exponentialRampToValueAtTime(.001,e+.038),s.connect(t),t.connect(i),i.connect(this.masterGain),s.start(e),s.stop(e+.045)}playPartCleanPop(){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const e=this.ctx.currentTime,s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const t=this.ctx.createBiquadFilter();t.type="bandpass",t.frequency.setValueAtTime(900,e),t.frequency.exponentialRampToValueAtTime(3400,e+.14),t.Q.value=4.5;const i=this.ctx.createGain();i.gain.setValueAtTime(.32,e),i.gain.exponentialRampToValueAtTime(.001,e+.17),s.connect(t),t.connect(i),i.connect(this.masterGain),s.start(e),s.stop(e+.19)}playContractComplete(){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const e=this.ctx.currentTime,s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const t=this.ctx.createBiquadFilter();t.type="bandpass",t.frequency.setValueAtTime(1400,e),t.frequency.exponentialRampToValueAtTime(3800,e+.25),t.frequency.exponentialRampToValueAtTime(1100,e+.55),t.Q.value=1.8;const i=this.ctx.createGain();i.gain.setValueAtTime(.01,e),i.gain.linearRampToValueAtTime(.38,e+.08),i.gain.exponentialRampToValueAtTime(.001,e+.6),s.connect(t),t.connect(i),i.connect(this.masterGain),s.start(e),s.stop(e+.62)}playRadarPulse(){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const e=this.ctx.currentTime,s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const t=this.ctx.createBiquadFilter();t.type="bandpass",t.frequency.setValueAtTime(650,e),t.frequency.exponentialRampToValueAtTime(2200,e+.22),t.Q.value=6;const i=this.ctx.createGain();i.gain.setValueAtTime(.24,e),i.gain.exponentialRampToValueAtTime(.001,e+.26),s.connect(t),t.connect(i),i.connect(this.masterGain),s.start(e),s.stop(e+.28)}playLandingThud(){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const e=this.ctx.currentTime,s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const t=this.ctx.createBiquadFilter();t.type="lowpass",t.frequency.setValueAtTime(240,e),t.frequency.exponentialRampToValueAtTime(65,e+.16);const i=this.ctx.createGain();i.gain.setValueAtTime(.42,e),i.gain.exponentialRampToValueAtTime(.001,e+.18),s.connect(t),t.connect(i),i.connect(this.masterGain),s.start(e),s.stop(e+.2)}playWaterDrip(){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const e=this.ctx.currentTime,s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const t=this.ctx.createBiquadFilter();t.type="bandpass";const i=1100+Math.random()*500;t.frequency.setValueAtTime(i,e),t.frequency.exponentialRampToValueAtTime(i*2.1,e+.045),t.Q.value=9;const a=this.ctx.createGain();a.gain.setValueAtTime(.11,e),a.gain.exponentialRampToValueAtTime(.001,e+.055),s.connect(t),t.connect(a),a.connect(this.masterGain),s.start(e),s.stop(e+.065)}playCoinTick(){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const e=this.ctx.currentTime,s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const t=this.ctx.createBiquadFilter();t.type="bandpass",t.frequency.value=3800+Math.random()*600,t.Q.value=6.5;const i=this.ctx.createGain();i.gain.setValueAtTime(.18,e),i.gain.exponentialRampToValueAtTime(.001,e+.048),s.connect(t),t.connect(i),i.connect(this.masterGain),s.start(e),s.stop(e+.055)}}const dt=0,At=1,mt=2,Le=3,bs={water:{shape:dt,spread:1.9,speed:[1.9,4.1],life:[.24,.46],gravity:6.8,drag:.45,size:[.024,.044],color:[.8,.95,1],maxAlpha:.72},drip:{shape:dt,spread:.06,speed:[0,.12],life:[.45,.82],gravity:5.8,drag:.1,size:[.018,.03],color:[.82,.96,1],maxAlpha:.65},mist:{shape:Le,spread:1.8,speed:[.45,1.2],life:[.34,.68],gravity:.4,drag:1.8,size:[.2,.38],color:[.92,.98,1],maxAlpha:.24},mud:{shape:mt,spread:1.9,speed:[1.8,3.6],life:[.3,.54],gravity:8.2,drag:.3,size:[.028,.056],color:[.14,.085,.045],maxAlpha:.9},rust:{shape:mt,spread:1.9,speed:[1.8,3.4],life:[.3,.52],gravity:7.8,drag:.3,size:[.026,.054],color:[.45,.14,.04],maxAlpha:.9},foam:{shape:Le,spread:1.35,speed:[.55,1.4],life:[.44,.78],gravity:1.2,drag:1.3,size:[.11,.22],color:[.96,.99,1],maxAlpha:.82},sparkle:{shape:At,spread:1.4,speed:[.7,1.7],life:[.55,.9],gravity:-.3,drag:1.6,size:[.18,.34],color:[1.55,1.35,.72],maxAlpha:.92},dust:{shape:Le,spread:2.5,speed:[.45,1.3],life:[.65,1.2],gravity:-.15,drag:2.4,size:[.22,.44],color:[.55,.46,.36],maxAlpha:.26}},de=700,xs=1.55*1.55,Ms=-.02,Ss=-.18,qe=(u,e)=>u+Math.random()*(e-u);class Ts{constructor(){n(this,"points");n(this,"slots",[]);n(this,"positions",new Float32Array(de*3));n(this,"velocities",new Float32Array(de*3));n(this,"colors",new Float32Array(de*3));n(this,"sizes",new Float32Array(de));n(this,"shapes",new Float32Array(de));n(this,"alphas",new Float32Array(de));n(this,"geometry");n(this,"cursor",0);n(this,"activeCount",0);for(let s=0;s<de;s++)this.slots.push({active:!1,age:0,life:1,px:0,py:-999,pz:0,vx:0,vy:0,vz:0,gravity:5,drag:0,size:.08,r:1,g:1,b:1,shape:0,maxAlpha:1}),this.positions[s*3+1]=-999;this.geometry=new Se,this.geometry.setAttribute("position",new ae(this.positions,3)),this.geometry.setAttribute("aVel",new ae(this.velocities,3)),this.geometry.setAttribute("color",new ae(this.colors,3)),this.geometry.setAttribute("aSize",new ae(this.sizes,1)),this.geometry.setAttribute("aShape",new ae(this.shapes,1)),this.geometry.setAttribute("aAlpha",new ae(this.alphas,1));for(const s of["position","aVel","color","aSize","aShape","aAlpha"])this.geometry.getAttribute(s).setUsage($t);const e=new ee({transparent:!0,depthWrite:!1,vertexColors:!0,uniforms:{uScale:{value:420}},vertexShader:`
        attribute vec3 aVel;
        attribute float aSize;
        attribute float aShape;
        attribute float aAlpha;
        varying vec3 vColor;
        varying float vShape;
        varying float vAlpha;
        varying vec2 vDir;
        varying float vStretch;
        uniform float uScale;
        void main() {
          vColor = color;
          vShape = aShape;
          vAlpha = aAlpha;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vec4 c0 = projectionMatrix * mv;
          vec4 c1 = projectionMatrix * (modelViewMatrix * vec4(position + aVel * 0.035, 1.0));
          float aspect = projectionMatrix[1][1] / projectionMatrix[0][0];
          vec2 d = (c1.xy / c1.w - c0.xy / c0.w) * vec2(aspect, 1.0);
          float len = length(d);
          vDir = len > 1e-5 ? d / len : vec2(0.0, 1.0);
          // Only droplets & chunks streak; soft puffs and sparkles stay round
          float canStretch = (aShape < 0.5 || abs(aShape - 2.0) < 0.5) ? 1.0 : 0.0;
          vStretch = 1.0 + clamp(len * 22.0, 0.0, 2.2) * canStretch;
          gl_PointSize = max(1.0, aSize * vStretch * (uScale / max(0.5, -mv.z)));
          gl_Position = c0;
        }
      `,fragmentShader:`
        varying vec3 vColor;
        varying float vShape;
        varying float vAlpha;
        varying vec2 vDir;
        varying float vStretch;
        float h(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
        void main() {
          vec2 c = (gl_PointCoord - 0.5) * 2.0;
          c.y = -c.y;
          vec2 local = vec2(dot(c, vDir), dot(c, vec2(-vDir.y, vDir.x)) * vStretch);
          float d = length(local);
          if (d > 1.0) discard;
          vec3 col = vColor;
          float a = 0.0;
          if (vShape < 0.5) {
            // Silky fluid water streak/teardrop (no dark dotty outlines!)
            float soft = smoothstep(1.0, 0.15, d);
            float core = smoothstep(0.65, 0.0, d);
            col = mix(vColor, vec3(1.15, 1.25, 1.32), core * 0.65);
            a = soft * (0.35 + core * 0.52);
          } else if (vShape < 1.5) {
            float ax = abs(c.x);
            float ay = abs(c.y);
            float cross = exp(-ay * 11.5) * exp(-ax * 2.4) + exp(-ax * 11.5) * exp(-ay * 2.4);
            a = clamp(cross + exp(-d * 5.2), 0.0, 1.0);
          } else if (vShape < 2.5) {
            // Crisp dark mud / rust flecks
            float ragged = 0.72 + h(floor(local * 3.0) + vColor.rg * 17.0) * 0.28;
            a = smoothstep(ragged, ragged - 0.14, d);
            col = vColor * (0.8 + smoothstep(0.2, -0.6, local.y - local.x) * 0.45);
          } else {
            a = smoothstep(1.0, 0.12, d) * (0.6 + 0.4 * smoothstep(0.9, 0.5, d));
          }
          a *= vAlpha;
          if (a < 0.01) discard;
          gl_FragColor = vec4(col, min(a, 0.95));
        }
      `});this.points=new je(this.geometry,e),this.points.frustumCulled=!1}spawnBurst(e,s,t,i){const a=bs[t];for(let o=0;o<i;o++){const r=this.slots[this.cursor];this.cursor=(this.cursor+1)%de,r.active||this.activeCount++;const l=qe(a.speed[0],a.speed[1]);r.active=!0,r.age=0,r.shape=a.shape,r.life=qe(a.life[0],a.life[1]),r.gravity=a.gravity,r.drag=a.drag,r.size=qe(a.size[0],a.size[1]),r.maxAlpha=a.maxAlpha;const h=.88+Math.random()*.24;r.r=a.color[0]*h,r.g=a.color[1]*h,r.b=a.color[2]*h,r.px=e.x+(Math.random()-.5)*.08,r.py=e.y+(Math.random()-.5)*.08,r.pz=e.z+(Math.random()-.5)*.08,r.vx=s.x*l+(Math.random()-.5)*a.spread,r.vy=s.y*l+Math.random()*1.15*(t==="drip"?0:1),r.vz=s.z*l+(Math.random()-.5)*a.spread}}spawnCelebrationRing(e,s,t=52){const i=new M(0,1,0),a=new M;for(let o=0;o<t;o++){const r=Math.random()*Math.PI*2,l=Math.random()*s;a.set(e.x+Math.cos(r)*l,e.y+(Math.random()-.5)*s*1.15,e.z+Math.sin(r)*l),this.spawnBurst(a,i,"sparkle",1)}}spawnDustRing(e,s,t=26){const i=new M,a=new M;for(let o=0;o<t;o++){const r=o/t*Math.PI*2+Math.random()*.2;i.set(Math.cos(r),.25,Math.sin(r)).normalize(),a.set(e.x+Math.cos(r)*s,e.y+.04,e.z+Math.sin(r)*s),this.spawnBurst(a,i,"dust",1)}}update(e){if(this.activeCount===0)return;let s=0;for(let t=0;t<de;t++){const i=this.slots[t];if(!i.active)continue;if(i.age+=e,i.age>=i.life){i.active=!1,this.positions[t*3+1]=-999,this.sizes[t]=0,this.alphas[t]=0;continue}s++;const a=Math.max(0,1-i.drag*e);i.vx*=a,i.vz*=a,i.vy=i.vy*a-i.gravity*e,i.px+=i.vx*e,i.py+=i.vy*e,i.pz+=i.vz*e;const o=i.px*i.px+i.pz*i.pz<xs?Ms:Ss;i.py<o&&i.gravity>1&&(i.py=o,i.vy*=-.22,i.vx*=.55,i.vz*=.55);const r=i.age/i.life,l=t*3;if(this.positions[l]=i.px,this.positions[l+1]=i.py,this.positions[l+2]=i.pz,this.velocities[l]=i.vx,this.velocities[l+1]=i.vy,this.velocities[l+2]=i.vz,this.colors[l]=i.r,this.colors[l+1]=i.g,this.colors[l+2]=i.b,this.shapes[t]=i.shape,i.shape===At){const h=Math.sin(r*Math.PI);this.sizes[t]=i.size*h,this.alphas[t]=h}else i.shape===Le?(this.sizes[t]=i.size*(.6+r*.8),this.alphas[t]=i.maxAlpha*Math.sin(Math.min(1,r*1.4)*Math.PI*.5+Math.PI*.5*r)):(this.sizes[t]=i.size*(.55+.45*(1-r)),this.alphas[t]=Math.min(i.maxAlpha,(1-r)*1.6))}this.activeCount=s;for(const t of["position","aVel","color","aSize","aShape","aAlpha"])this.geometry.getAttribute(t).needsUpdate=!0}}const Cs=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,ks=`
  precision highp float;
  varying vec2 vUv;
  uniform int uKind;
  uniform int uChannel;
  uniform float uSeed;
  uniform float uParam;
  uniform vec3 uA;
  uniform vec3 uB;
  uniform vec3 uC;
  uniform vec3 uD;

  float h21(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031 + uSeed * 0.0173);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }
  vec2 h22(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973) + uSeed * 0.0173);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.xx + p3.yz) * p3.zy);
  }
  float vnoise(vec2 uv, vec2 per) {
    vec2 f = uv * per;
    vec2 i = floor(f);
    vec2 t = f - i;
    vec2 i0 = mod(i, per);
    vec2 i1 = mod(i + 1.0, per);
    float a = h21(i0);
    float b = h21(vec2(i1.x, i0.y));
    float c = h21(vec2(i0.x, i1.y));
    float d = h21(i1);
    vec2 s = t * t * (3.0 - 2.0 * t);
    return mix(mix(a, b, s.x), mix(c, d, s.x), s.y);
  }
  float fbm(vec2 uv, vec2 per, int oct) {
    float s = 0.0;
    float a = 0.5;
    float n = 0.0;
    for (int o = 0; o < 7; o++) {
      if (o >= oct) break;
      s += vnoise(uv, per) * a;
      n += a;
      a *= 0.5;
      per *= 2.0;
    }
    return s / n;
  }
  // x = F1, y = F2, z = random id of nearest cell
  vec3 worley(vec2 uv, float per) {
    vec2 f = uv * per;
    vec2 i = floor(f);
    float f1 = 9.0;
    float f2 = 9.0;
    float id = 0.0;
    for (int y = -1; y <= 1; y++) {
      for (int x = -1; x <= 1; x++) {
        vec2 c = i + vec2(float(x), float(y));
        vec2 w = mod(c, per);
        vec2 d = c + h22(w) - f;
        float dd = dot(d, d);
        if (dd < f1) { f2 = f1; f1 = dd; id = h21(w + 7.0); }
        else if (dd < f2) { f2 = dd; }
      }
    }
    return vec3(sqrt(f1), sqrt(f2), id);
  }
  float rand1(float i) { return h21(vec2(i, 17.0)); }

  vec3 col = vec3(0.5);
  float hgt = 0.5;
  float rgh = 1.0;

  // ---------------------------------------------------------------- metals
  // uA lo, uB hi, uC tarnish, uParam: 1 = hammered
  void metal(vec2 uv) {
    float tarn = fbm(uv, vec2(4.0), 5);
    float brush = vnoise(uv, vec2(2.0, 256.0)) * 0.55 + vnoise(uv, vec2(4.0, 512.0)) * 0.3 + vnoise(uv, vec2(1.0, 1024.0)) * 0.15;
    col = mix(uA, uB, clamp(brush * 0.75 + (1.0 - tarn) * 0.45 - 0.1, 0.0, 1.0));
    float t = smoothstep(0.52, 0.78, tarn) * 0.5;
    col = mix(col, uC, t);
    hgt = 0.5 + (brush - 0.5) * 0.3;
    if (uParam > 0.5) {
      vec3 w = worley(uv, 16.0);
      float dimple = smoothstep(0.0, 0.75, w.x);
      hgt += (dimple - 0.6) * 0.45;
      col *= 0.94 + dimple * 0.1;
    }
    // Fine micro-scratches
    float scratch = smoothstep(0.93, 1.0, vnoise(uv * vec2(1.0, 0.25) + vec2(uv.y * 0.6, 0.0), vec2(64.0, 2.0)));
    col *= 1.0 + scratch * 0.12;
    rgh = 0.55 + t * 0.8 + (1.0 - brush) * 0.12 - scratch * 0.1;
  }

  // uA lo, uB hi, uC speck (cast iron / bronze)
  void castMetal(vec2 uv) {
    float mottle = fbm(uv, vec2(4.0), 5);
    float sand = vnoise(uv, vec2(256.0)) * 0.6 + vnoise(uv, vec2(512.0)) * 0.4;
    float pit = smoothstep(0.78, 0.92, vnoise(uv, vec2(128.0)));
    col = mix(uA, uB, clamp(mottle * 1.2 - 0.15 + (sand - 0.5) * 0.25, 0.0, 1.0));
    col = mix(col, uC, smoothstep(0.7, 0.85, fbm(uv, vec2(8.0), 3)) * 0.35);
    col *= 1.0 - pit * 0.35;
    hgt = 0.5 + (sand - 0.5) * 0.45 - pit * 0.35;
    rgh = 0.7 + mottle * 0.3;
  }

  // --------------------------------------------------------------- enamels
  // uA lo, uB hi, uC stripe, uD accent
  void enamel(vec2 uv) {
    float cloud = fbm(uv, vec2(4.0), 4);
    col = mix(uA, uB, cloud);
    float peel = vnoise(uv, vec2(64.0)) * 0.6 + vnoise(uv, vec2(128.0)) * 0.4;
    hgt = 0.5 + (peel - 0.5) * 0.12;
    float v = uv.y;
    float s1 = step(abs(v - 0.83), 0.012) + step(abs(v - 0.17), 0.012);
    float s2 = step(abs(v - 0.805), 0.004) + step(abs(v - 0.195), 0.004);
    if (s1 > 0.0) { col = uC; hgt += 0.18; }
    else if (s2 > 0.0) { col = uD; hgt += 0.1; }
    float chip = smoothstep(0.74, 0.77, fbm(uv, vec2(8.0), 3));
    col = mix(col, vec3(0.17, 0.165, 0.17), chip);
    hgt -= chip * 0.3;
    rgh = 0.55 + chip * 0.45 + (1.0 - cloud) * 0.08;
  }

  void ceramic(vec2 uv) {
    vec3 glaze = vec3(0.965, 0.937, 0.875);
    vec3 glazeWarm = vec3(0.914, 0.863, 0.753);
    vec3 cobalt = vec3(0.086, 0.247, 0.502);
    vec3 cobaltDeep = vec3(0.047, 0.153, 0.353);
    vec3 gold = vec3(0.831, 0.604, 0.208);
    col = mix(glaze, glazeWarm, fbm(uv, vec2(4.0), 4) * 0.7);
    float pool = fbm(uv, vec2(16.0), 3);
    vec3 paint = mix(cobalt, cobaltDeep, clamp(pool * 1.3 - 0.2, 0.0, 1.0));
    float v = uv.y;
    float band = step(0.848, v) * step(v, 0.914) + step(0.086, v) * step(v, 0.152);
    col = mix(col, paint, band);
    col = mix(col, gold, step(abs(v - 0.823), 0.009) + step(abs(v - 0.177), 0.009));
    float cu = fract(uv.x * 8.0);
    float dd = abs(cu - 0.5) / 0.47 + abs(v - 0.5) / 0.242;
    col = mix(col, paint, step(abs(dd - 1.0), 0.05 + pool * 0.02));
    float rr = length(vec2((cu - 0.5) * 64.0, (v - 0.5) * 512.0));
    col = mix(col, gold, step(rr, 11.0));
    col = mix(col, paint, step(abs(rr - 19.0), 1.8));
    vec3 w = worley(uv, 16.0);
    float c = smoothstep(0.06, 0.0, w.y - w.x) * 0.42;
    col = mix(col, vec3(0.61, 0.52, 0.39), c);
    hgt = 0.5 - c * 0.25;
    rgh = 0.5 + c * 0.6 + vnoise(uv, vec2(32.0)) * 0.1;
  }

  // ------------------------------------------------------------------ wood
  // uA light, uB dark, uParam = plank count
  void wood(vec2 uv) {
    float planks = uParam;
    float pv = uv.y * planks;
    float pi = floor(pv);
    float lv = pv - pi;
    float off = rand1(pi * 7.0 + 3.0);
    float warp = fbm(vec2(fract(uv.x + off), uv.y), vec2(2.0, 8.0), 4);
    vec3 w = worley(uv, 4.0);
    float knot = step(w.z, 0.34) * smoothstep(0.22, 0.0, w.x);
    float t = uv.y * 22.0 + warp * 5.0 + off * 13.0 + knot * 3.0;
    float ring = fract(t);
    float late = smoothstep(0.62, 0.92, ring) * (1.0 - smoothstep(0.94, 1.0, ring));
    float fibre = vnoise(uv, vec2(8.0, 256.0)) * 0.5 + vnoise(uv, vec2(16.0, 512.0)) * 0.3 + vnoise(uv, vec2(32.0, 1024.0)) * 0.2;
    float pores = smoothstep(0.7, 0.9, vnoise(uv, vec2(64.0, 512.0))) * late;
    float tint = (rand1(pi * 13.0 + 1.0) - 0.5) * 0.18;
    col = mix(uA, uB, clamp(late * 0.75 + (fibre - 0.5) * 0.5 + 0.2 + tint, 0.0, 1.0));
    col = mix(col, uB * 0.8, knot * 0.65);
    col *= 1.0 - pores * 0.25;
    float wear = smoothstep(0.62, 0.8, fbm(uv, vec2(4.0), 4));
    col *= 1.0 + wear * 0.12;
    hgt = 0.55 - late * 0.18 + (fibre - 0.5) * 0.22 - knot * 0.1 - pores * 0.1;
    rgh = 0.82 + late * 0.12 - wear * 0.15;
    if (planks > 1.5) {
      float e = min(lv, 1.0 - lv) / planks;
      if (e < 0.0035) { col = vec3(0.12, 0.07, 0.03); hgt = 0.0; rgh = 1.0; }
      else { hgt *= smoothstep(0.0035, 0.012, e) * 0.4 + 0.6; }
    }
  }

  // ----------------------------------------------------------------- stone
  void marble(vec2 uv) {
    float f = fbm(uv, vec2(4.0), 5);
    col = mix(vec3(0.957, 0.941, 0.906), vec3(0.886, 0.863, 0.812), f * 0.9);
    float t = uv.x * 2.0 + uv.y * 2.0 + f * 3.4;
    float v1 = pow(1.0 - abs(sin(t * 3.14159265)), 14.0);
    float t2 = uv.x * 4.0 - uv.y * 2.0 + fbm(uv, vec2(4.0), 4) * 2.2;
    float v2 = pow(1.0 - abs(sin(t2 * 3.14159265)), 26.0);
    col = mix(col, vec3(0.498, 0.522, 0.565), v1 * 0.75);
    col = mix(col, vec3(0.722, 0.592, 0.353), v2 * 0.55);
    hgt = 0.5 - v1 * 0.06;
    rgh = 0.55 + v1 * 0.3;
  }

  void plaster(vec2 uv) {
    float blot = fbm(uv, vec2(4.0), 5);
    float trowel = vnoise(uv, vec2(8.0, 16.0)) * 0.6 + vnoise(uv, vec2(16.0, 32.0)) * 0.4;
    float sand = vnoise(uv, vec2(256.0)) * 0.6 + vnoise(uv, vec2(512.0)) * 0.4;
    col = mix(vec3(0.949, 0.886, 0.776), vec3(0.851, 0.749, 0.596), clamp(blot * 1.25 - 0.25 + (trowel - 0.5) * 0.3, 0.0, 1.0));
    col *= 0.97 + sand * 0.06;
    hgt = 0.55 + (trowel - 0.5) * 0.35 + (sand - 0.5) * 0.12;
    rgh = 0.92 + sand * 0.08;
    vec3 w = worley(uv, 8.0);
    float ck = smoothstep(0.022, 0.0, w.y - w.x) * smoothstep(0.62, 0.74, fbm(uv, vec2(4.0), 3));
    col = mix(col, vec3(0.55, 0.45, 0.33), ck * 0.5);
    hgt -= ck * 0.3;
    // Damp water stains running down
    float drip = smoothstep(0.62, 0.8, fbm(uv, vec2(16.0, 2.0), 3)) * smoothstep(0.5, 0.75, blot);
    col *= 1.0 - drip * 0.12;
    // Fallen stucco revealing terracotta brick
    float expo = smoothstep(0.29, 0.25, blot);
    if (expo > 0.0) {
      float row = floor(uv.y * 48.0);
      float bu = uv.x * 24.0 + mod(row, 2.0) * 0.5;
      float lu = fract(bu);
      float lv = uv.y * 48.0 - row;
      float isMortar = max(step(lu, 0.06), step(lv, 0.14));
      float bt = rand1(row * 31.0 + floor(bu));
      vec3 brick = mix(vec3(0.706, 0.384, 0.239), vec3(0.498, 0.239, 0.133), step(0.5, bt));
      brick *= 0.9 + sand * 0.2;
      vec3 bc = mix(brick, vec3(0.804, 0.733, 0.612), isMortar);
      col = mix(col, bc, expo);
      hgt = mix(hgt, mix(0.22, 0.05, isMortar), expo);
      rgh = mix(rgh, 1.0, expo);
      float lip = smoothstep(0.0, 0.25, expo) * smoothstep(1.0, 0.6, expo);
      col *= 1.0 - lip * 0.18;
    }
  }

  void stoneTile(vec2 uv) {
    vec2 t = uv * 4.0;
    vec2 ti = floor(t);
    vec2 l = t - ti;
    float id = ti.x + ti.y * 4.0;
    float tint = rand1(id * 17.0 + 5.0);
    float grain = fbm(uv, vec2(8.0), 5);
    float speck = vnoise(uv, vec2(512.0));
    col = mix(vec3(0.812, 0.749, 0.624), vec3(0.659, 0.592, 0.478), clamp(tint * 0.7 + (grain - 0.5) * 0.9, 0.0, 1.0));
    col *= 0.94 + speck * 0.12;
    float e = min(min(l.x, 1.0 - l.x), min(l.y, 1.0 - l.y)) + (vnoise(uv, vec2(64.0)) - 0.5) * 0.02;
    hgt = 0.35 + smoothstep(0.015, 0.07, e) * 0.5 + (grain - 0.5) * 0.18;
    rgh = 0.85 + speck * 0.15;
    if (e < 0.015) {
      col = vec3(0.435, 0.376, 0.302) * (0.85 + speck * 0.3);
      hgt = 0.08;
      rgh = 1.0;
    } else {
      float centre = smoothstep(0.08, 0.5, e);
      col *= 0.9 + centre * 0.12;
      rgh -= centre * 0.18;
      if (rand1(id * 3.0 + 11.0) > 0.6) {
        vec3 w = worley(uv, 8.0);
        float ck = smoothstep(0.025, 0.0, w.y - w.x);
        col *= 1.0 - ck * 0.45;
        hgt -= ck * 0.25;
      }
    }
  }

  void turntable(vec2 uv) {
    vec2 d = uv - 0.5;
    float r = length(d) * 2.0;
    float ang = atan(d.y, d.x);
    float lathe = vnoise(vec2(r * 0.7, 0.5), vec2(512.0, 1.0)) * 0.7 + vnoise(vec2(r * 0.7, 0.3), vec2(128.0, 1.0)) * 0.3;
    col = mix(vec3(0.361, 0.392, 0.439), vec3(0.663, 0.698, 0.741), clamp(0.75 - r * 0.35 + (lathe - 0.5) * 0.55, 0.0, 1.0));
    hgt = 0.5 + (lathe - 0.5) * 0.35;
    for (int k = 0; k < 3; k++) {
      float gr = 0.28 + float(k) * 0.3;
      float g = smoothstep(0.012, 0.0, abs(r - gr));
      col *= 1.0 - g * 0.45;
      hgt -= g * 0.4;
    }
    float sector = fract(ang / 6.2831853 * 8.0 + 8.0);
    float chan = smoothstep(0.03, 0.0, abs(sector - 0.5) * r) * smoothstep(0.12, 0.18, r) * smoothstep(0.92, 0.86, r);
    col *= 1.0 - chan * 0.5;
    hgt -= chan * 0.45;
    vec3 w = worley(uv, 8.0);
    float ring = smoothstep(0.05, 0.0, abs(w.x - 0.22)) * step(0.5, w.z) * 0.5;
    col = mix(col, vec3(0.788, 0.761, 0.678), ring * 0.35);
    rgh = 0.75 + ring * 0.5 + (1.0 - lathe) * 0.1;
  }

  void rubber(vec2 uv) {
    float by = floor(uv.y * 18.0);
    float bu = uv.x * 12.0 + mod(by, 2.0) * 0.43;
    float lu = fract(bu);
    float lv = uv.y * 18.0 - by;
    float block = step(0.12, lu) * step(lu, 0.88) * step(0.18, lv) * step(lv, 0.82);
    float grit = vnoise(uv, vec2(256.0));
    col = mix(vec3(0.071, 0.078, 0.094), vec3(0.145, 0.161, 0.184), block) * (0.9 + grit * 0.2);
    hgt = mix(0.12, 0.75 + grit * 0.08, block);
    rgh = 0.85 + grit * 0.15;
  }

  void glass(vec2 uv) {
    float smudge = fbm(uv, vec2(4.0), 4);
    col = mix(vec3(0.902, 0.965, 0.984), vec3(0.965, 0.988, 1.0), smudge);
    rgh = 0.35 + smoothstep(0.55, 0.8, smudge) * 0.6;
  }

  vec3 toLinear(vec3 c) {
    c = clamp(c, 0.0, 1.0);
    return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c));
  }

  void main() {
    vec2 uv = vUv;
    if (uKind == 0) metal(uv);
    else if (uKind == 1) castMetal(uv);
    else if (uKind == 2) enamel(uv);
    else if (uKind == 3) ceramic(uv);
    else if (uKind == 4) wood(uv);
    else if (uKind == 5) marble(uv);
    else if (uKind == 6) plaster(uv);
    else if (uKind == 7) stoneTile(uv);
    else if (uKind == 8) turntable(uv);
    else if (uKind == 9) rubber(uv);
    else glass(uv);

    if (uChannel == 0) gl_FragColor = vec4(toLinear(col), 1.0);
    else if (uChannel == 1) gl_FragColor = vec4(vec3(clamp(hgt, 0.0, 1.0)), 1.0);
    else gl_FragColor = vec4(vec3(clamp(rgh, 0.0, 1.0)), 1.0);
  }
`,Ps={brass:{kind:0,size:512,repeat:1,param:1,colors:["#c58f2c","#f6d983","#6b4a18"]},bronze:{kind:1,size:512,repeat:1,colors:["#7d4721","#cf9358","#3c6b55"]},copper:{kind:0,size:512,repeat:1,param:0,colors:["#a9502a","#f2a275","#5c2412"]},chrome:{kind:0,size:256,repeat:1,param:0,colors:["#c3ccd6","#fbfdff","#8e98a4"]},darkIron:{kind:1,size:256,repeat:1,colors:["#262b32","#4f5862","#6b3a22"]},crimsonEnamel:{kind:2,size:512,repeat:1,colors:["#9c141d","#d93434","#f8e6be","#d99d30"]},tealEnamel:{kind:2,size:512,repeat:1,colors:["#0d5b66","#22a0ad","#f2cf78","#f6ecd0"]},cobaltCeramic:{kind:3,size:1024,repeat:1},oakWood:{kind:4,size:512,repeat:1,param:1,colors:["#a8713f","#5c3519"]},benchOak:{kind:4,size:1024,repeat:2,param:4,colors:["#bb8550","#6e4321"]},marble:{kind:5,size:512,repeat:1},glass:{kind:10,size:128,repeat:1},rubber:{kind:9,size:256,repeat:1},courtyardPlaster:{kind:6,size:1024,repeat:3},stoneTile:{kind:7,size:1024,repeat:6},turntableSteel:{kind:8,size:1024,repeat:1}};let Qe=null;const pt=new Map;function Rs(u){const e=new ee({vertexShader:Cs,fragmentShader:ks,depthTest:!1,depthWrite:!1,uniforms:{uKind:{value:0},uChannel:{value:0},uSeed:{value:0},uParam:{value:0},uA:{value:new N},uB:{value:new N},uC:{value:new N},uD:{value:new N}}}),s=new x(new ne(2,2),e);s.frustumCulled=!1;const t=new Ke;t.add(s),Qe={renderer:u,scene:t,camera:new Yt,material:e}}function Ee(u,e){const s=parseInt((e??"#808080").slice(1),16);u.setRGB((s>>16&255)/255,(s>>8&255)/255,(s&255)/255,Qt)}function As(u,e){if(!Qe)throw new Error("initTextureBaker() must run before getPBRTextures()");const{renderer:s,scene:t,camera:i,material:a}=Qe,o=a.uniforms;o.uKind.value=e.kind,o.uParam.value=e.param??0,o.uSeed.value=u.length*41.3+u.charCodeAt(0)*1.93+u.charCodeAt(1)*.71;const r=e.colors??["#808080"];Ee(o.uA.value,r[0]),Ee(o.uB.value,r[1]),Ee(o.uC.value,r[2]),Ee(o.uD.value,r[3]);const l=s.getRenderTarget(),h=Math.min(8,s.capabilities.getMaxAnisotropy()),c=d=>{const p=new be(e.size,e.size,{depthBuffer:!1,generateMipmaps:!0,minFilter:Kt,magFilter:ke,wrapS:Fe,wrapT:Fe,anisotropy:h,colorSpace:d===0?Tt:jt});return o.uChannel.value=d,s.setRenderTarget(p),s.render(t,i),p.texture.repeat.set(e.repeat,e.repeat),p.texture},m={map:c(0),bumpMap:c(1),roughnessMap:c(2)};return s.setRenderTarget(l),m}function Me(u){const e=pt.get(u);if(e)return e;const s=As(u,Ps[u]);return pt.set(u,s),s}const Ds=`
  #include <common>
  varying float vLocalY;
`,Es=`
  #include <begin_vertex>
  vLocalY = position.y;
`,Bs=`
  #include <common>
  varying float vLocalY;
  uniform sampler2D uDirtMask;
  uniform sampler2D uWetMask;
  uniform vec3 uMudColor;
  uniform vec3 uMudDark;
  uniform vec3 uRustColor;
  uniform float uRustGloss;
  uniform float uPorosity;
  uniform float uRadarPulse;
  uniform float uCleanSweep;
  uniform float uTime;

  float grimeHash(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }
  float grimeNoise(vec2 uv) {
    vec2 i = floor(uv);
    vec2 f = fract(uv);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(grimeHash(i), grimeHash(i + vec2(1.0, 0.0)), u.x),
      mix(grimeHash(i + vec2(0.0, 1.0)), grimeHash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }
  // x = distance to cell border (F2 - F1), y = F1
  vec2 grimeCells(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    float f1 = 8.0;
    float f2 = 8.0;
    for (int y = -1; y <= 1; y++) {
      for (int x = -1; x <= 1; x++) {
        vec2 g = vec2(float(x), float(y));
        vec2 o = vec2(grimeHash(i + g), grimeHash(i + g + 19.7));
        vec2 r = g + o - f;
        float d = dot(r, r);
        if (d < f1) { f2 = f1; f1 = d; } else if (d < f2) { f2 = d; }
      }
    }
    return vec2(sqrt(f2) - sqrt(f1), sqrt(f1));
  }
`,Ls=`
  #include <map_fragment>
  vec4 ggMask = texture2D(uDirtMask, vMapUv);
  float ggWet = texture2D(uWetMask, vMapUv).r;
  float ggN1 = grimeNoise(vMapUv * 36.0);
  float ggN2 = grimeNoise(vMapUv * 88.0);
  float ggN3 = grimeNoise(vMapUv * 150.0);
  float ggCrumb = ggN1 * 0.54 + ggN2 * 0.32 + ggN3 * 0.14;
  vec3 ggBase = diffuseColor.rgb;

  // ---- Mud: thin stain film -> thick dusty crust with dry cracks
  float ggMudRaw = ggMask.r + (ggCrumb - 0.5) * 0.24 * step(0.01, ggMask.r);
  float ggMud = smoothstep(0.02, 0.26, ggMudRaw);
  float ggThick = smoothstep(0.34, 0.78, ggMudRaw);
  vec2 ggCell = grimeCells(vMapUv * 24.0 + ggN1 * 0.6);
  float ggCrack = (1.0 - smoothstep(0.0, 0.06 + ggN2 * 0.04, ggCell.x)) * ggThick * (1.0 - ggWet);
  vec3 ggDry = mix(uMudColor * 0.7, uMudColor * 1.35, ggCrumb);
  ggDry *= 0.88 + smoothstep(0.0, 0.5, ggCell.y) * 0.18; // domed crust flakes
  vec3 ggWetMud = uMudDark * (0.75 + ggCrumb * 0.55);
  vec3 ggStain = mix(ggBase * 0.5, uMudDark * 1.6, 0.85);
  vec3 ggMudCol = mix(ggStain, ggDry, ggThick);
  ggMudCol = mix(ggMudCol, ggWetMud, ggWet * 0.85);
  ggMudCol *= 1.0 - ggCrack * 0.7;

  // ---- Rust / moss / verdigris / tar: pitted multi-tone crust + bleed halo
  float ggRustRaw = ggMask.g + (ggCrumb - 0.5) * 0.28 * step(0.01, ggMask.g);
  float ggRust = smoothstep(0.08, 0.45, ggRustRaw);
  float ggHalo = smoothstep(0.0, 0.12, ggMask.g) * (1.0 - ggRust);
  float ggFlake = smoothstep(0.55, 0.8, grimeNoise(vMapUv * 70.0 + 3.1));
  vec3 ggRustCol = mix(uRustColor * 0.38, uRustColor * 1.55, ggCrumb);
  ggRustCol = mix(ggRustCol, uRustColor * vec3(1.5, 1.25, 0.8), ggFlake * 0.45);
  ggRustCol *= 0.8 + ggN3 * 0.35;

  // ---- Active foam: dense bubble cells that slowly pop & drift
  float ggFoam = smoothstep(0.05, 0.55, ggMask.b);
  vec2 ggBub = grimeCells(vMapUv * 75.0 + vec2(0.0, uTime * 0.12));
  float ggBubbleRim = smoothstep(0.02, 0.12, ggBub.x) * (1.0 - smoothstep(0.12, 0.3, ggBub.x));
  float ggBubbleDome = 1.0 - smoothstep(0.0, 0.55, ggBub.y);
  vec3 ggFoamCol = vec3(0.92, 0.96, 1.0) * (0.86 + ggBubbleDome * 0.16);
  ggFoamCol = mix(ggFoamCol, ggRustCol * 1.6 + 0.25, ggRust * 0.3);
  ggFoamCol = mix(ggFoamCol, uMudColor * 1.6 + 0.2, ggMud * 0.22);

  // ---- Compose
  float ggPolish = ggMask.a;
  diffuseColor.rgb *= 1.0 + ggPolish * 0.16;
  diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * mix(vec3(1.0), uRustColor * 2.2, 0.55), ggHalo * 0.6);
  diffuseColor.rgb = mix(diffuseColor.rgb, ggRustCol, ggRust);
  diffuseColor.rgb = mix(diffuseColor.rgb, ggMudCol, ggMud);
  // Wet darkening of porous surfaces
  diffuseColor.rgb *= 1.0 - ggWet * (0.12 + uPorosity * 0.28) * (1.0 - ggMud);
  diffuseColor.rgb = mix(diffuseColor.rgb, ggFoamCol, ggFoam * 0.94);

  // ---- Smooth glossy water sheen & gentle vertical sheet-flow (zero noisy pixel speckles!)
  float ggFlow = grimeNoise(vec2(vMapUv.x * 26.0, vMapUv.y * 6.0 + uTime * 0.55));
  float ggSheen = ggWet * (0.72 + ggFlow * 0.28) * (1.0 - ggFoam);
`,Is=`
  #include <roughnessmap_fragment>
  float ggDirtTotal = clamp(ggMud + ggRust, 0.0, 1.0);
  roughnessFactor = mix(roughnessFactor, mix(0.96, 0.42, uRustGloss), ggRust);
  roughnessFactor = mix(roughnessFactor, mix(0.96, 0.34, ggWet), ggMud);
  roughnessFactor *= mix(1.0, 0.48, ggPolish * (1.0 - ggDirtTotal));
  // Silky smooth wet clearcoat gloss on freshly washed metal/glass/ceramic
  roughnessFactor = mix(roughnessFactor, 0.10, ggSheen * (1.0 - ggDirtTotal * 0.7) * 0.85);
  roughnessFactor = mix(roughnessFactor, 0.24, ggFoam);
`,zs=`
  #include <metalnessmap_fragment>
  float ggCover = clamp(smoothstep(0.0, 0.6, ggMud) + ggRust * 1.1 + ggFoam * 0.95, 0.0, 1.0);
  metalnessFactor *= (1.0 - ggCover);
`,Fs=`
  #include <normal_fragment_maps>
  // Smooth organic relief for mud, rust & foam only — keep clean wet brass razor-smooth!
  float ggReliefH = ggMud * (0.22 + ggThick * (0.45 + ggCrumb * 0.7)) - ggCrack * 0.45
    + ggRust * (0.4 + ggCrumb * 0.8 + ggFlake * 0.32)
    + ggFoam * (0.26 + ggBubbleDome * 0.48);
  if (ggMud + ggRust + ggFoam > 0.02) {
    vec3 ggDPosX = dFdx(vViewPosition);
    vec3 ggDPosY = dFdy(vViewPosition);
    float ggDHX = dFdx(ggReliefH);
    float ggDHY = dFdy(ggReliefH);
    vec3 ggSurfGrad = cross(ggDPosY, normal) * ggDHX + cross(normal, ggDPosX) * ggDHY;
    float ggInvDet = 1.0 / max(1e-5, abs(dot(ggDPosX, cross(ggDPosY, normal))));
    normal = normalize(normal - ggSurfGrad * ggInvDet * 0.055);
  }
`,_s=`
  #include <emissivemap_fragment>
  float ggAnyDirt = smoothstep(0.04, 0.24, max(ggMask.r, ggMask.g));
  float ggWave = 0.52 + 0.48 * sin(uTime * 9.0 + vMapUv.y * 24.0);
  totalEmissiveRadiance += vec3(1.65, 0.58, 0.06) * uRadarPulse * ggAnyDirt * ggWave;
  if (uCleanSweep > 0.001) {
    float sweepPos = (1.0 - uCleanSweep) * 2.4 - 0.2;
    float band = exp(-pow((vLocalY - sweepPos) * 4.5, 2.0));
    totalEmissiveRadiance += vec3(1.5, 1.35, 0.85) * band * sin(uCleanSweep * 3.14159);
  }
`,U=256,ce=64,Gs=.2,Us={rust:10237456,moss:3828255,verdigris:2787955,tar:1315350},Os=new Set(["wood","stone","ceramic","rubber"]);function Ws(u,e,s){const t=Math.floor(u),i=Math.floor(e),a=u-t,o=e-i,r=(g,v)=>{const y=Math.sin(g*127.1+v*311.7+s*74.7)*43758.5453;return y-Math.floor(y)},l=a*a*(3-2*a),h=o*o*(3-2*o),c=r(t,i),m=r(t+1,i),d=r(t,i+1),p=r(t+1,i+1);return c+(m-c)*l+(d-c)*h+(c-m-d+p)*l*h}function ft(u,e,s){let t=0,i=.5,a=1;for(let o=0;o<3;o++)t+=Ws(u*a,e*a,s+o*19.3)*i,a*=2.15,i*=.5;return t}class Hs{constructor(e){n(this,"id");n(this,"name");n(this,"surfaceType");n(this,"mesh");n(this,"material");n(this,"mud");n(this,"rust");n(this,"foam");n(this,"polish");n(this,"areaWeight");n(this,"initialDirtSum",0);n(this,"currentDirtSum",0);n(this,"totalAreaWeight",0);n(this,"polishSum",0);n(this,"dirtyVisual",!1);n(this,"hasActiveFoam",!1);n(this,"cleaned",!1);n(this,"cleanProgress",0);n(this,"polishProgress",0);n(this,"cleanSweepTimer",0);n(this,"popScaleTimer",0);n(this,"maskBytes");n(this,"maskTexture");n(this,"wet",new Float32Array(ce*ce));n(this,"wetBytes",new Uint8Array(ce*ce));n(this,"wetTexture");n(this,"anyWet",!1);n(this,"wetSyncAccum",0);n(this,"uniforms");n(this,"uvScaleFactor",1);this.id=e.id,this.name=e.name,this.surfaceType=e.surfaceType;const s=U*U;this.mud=new Float32Array(s),this.rust=new Float32Array(s),this.foam=new Float32Array(s),this.polish=new Float32Array(s),this.areaWeight=new Float32Array(s),this.maskBytes=new Uint8Array(s*4),this.computeAreaWeights(e.geometry),e.geometry.computeBoundingBox();const t=e.geometry.boundingBox,i=new M;t.getSize(i);const a=Math.max(.45,Math.cbrt(Math.max(.08,i.x*i.y+i.y*i.z+i.x*i.z)));this.uvScaleFactor=Math.min(1.75,Math.max(.75,1.25/a));const o=(e.seedOffset??1)*37.3+e.id.length*11.7;let r=0;for(let h=0;h<U;h++)for(let c=0;c<U;c++){const m=h*U+c,d=c/U*7,p=h/U*7,g=ft(d,p,o),v=ft(d*1.7+9.2,p*1.7+3.7,o+51),y=Math.min(1,Math.max(.42,.42+(g-.32)*1.8)),S=e.mudIntensity>.01?Math.min(1,e.mudIntensity*y):0;let P=0;if(e.rustIntensity>.01){const B=e.rustIntensity*Math.min(1,Math.max(0,(v-.2)*1.95));P=B>.12?Math.min(1,B):0}this.mud[m]=S,this.rust[m]=P,r+=(S+P*1.35)*this.areaWeight[m]}if(r<.001){r=0;for(let h=0;h<s;h++)this.mud[h]=Math.max(this.mud[h],.8),r+=this.mud[h]*this.areaWeight[h]}this.initialDirtSum=Math.max(.001,r),this.currentDirtSum=this.initialDirtSum,this.maskTexture=new nt(this.maskBytes,U,U,Jt,rt),this.maskTexture.minFilter=ke,this.maskTexture.magFilter=ke,this.maskTexture.wrapS=lt,this.maskTexture.wrapT=lt,this.maskTexture.flipY=!1,this.maskTexture.premultiplyAlpha=!1,this.maskTexture.generateMipmaps=!1,this.wetTexture=new nt(this.wetBytes,ce,ce,Zt,rt),this.wetTexture.minFilter=ke,this.wetTexture.magFilter=ke,this.wetTexture.generateMipmaps=!1,this.wetTexture.unpackAlignment=1,this.wetTexture.needsUpdate=!0,this.uniforms={uDirtMask:{value:this.maskTexture},uWetMask:{value:this.wetTexture},uRustGloss:{value:e.rustType==="tar"?1:0},uPorosity:{value:Os.has(e.surfaceType)?1:0},uMudColor:{value:new N(6247750)},uMudDark:{value:new N(2168848)},uRustColor:{value:new N(Us[e.rustType])},uRadarPulse:{value:0},uCleanSweep:{value:0},uTime:{value:0}};const l=Me(e.materialStyle);this.material=new Ct({map:l.map,bumpMap:l.bumpMap,bumpScale:e.bumpScale??.018,roughnessMap:l.roughnessMap,metalness:e.metalness,roughness:e.roughness,clearcoat:1,clearcoatRoughness:.08,transparent:e.transparent??!1,opacity:e.opacity??1,envMapIntensity:1.85}),this.material.customProgramCacheKey=()=>"grime_gleam_clearcoat_v5",this.material.onBeforeCompile=h=>{Object.assign(h.uniforms,this.uniforms),h.vertexShader=h.vertexShader.replace("#include <common>",Ds).replace("#include <begin_vertex>",Es),h.fragmentShader=h.fragmentShader.replace("#include <common>",Bs).replace("#include <map_fragment>",Ls).replace("#include <roughnessmap_fragment>",Is).replace("#include <metalnessmap_fragment>",zs).replace("#include <normal_fragment_maps>",Fs).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
          #ifdef USE_CLEARCOAT
            material.clearcoat = clamp((1.0 - ggDirtTotal * 0.92) * (0.28 + ggSheen * 0.72 + ggPolish * 0.55) * (1.0 - ggFoam * 0.85), 0.0, 1.0);
            material.clearcoatRoughness = mix(0.24, 0.04, clamp(ggSheen * 0.9 + ggPolish * 0.6, 0.0, 1.0));
          #endif`).replace("#include <emissivemap_fragment>",_s)},this.mesh=new x(e.geometry,this.material),this.mesh.name=e.id,this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.userData.cleanablePart=this,this.syncTexture()}applyTool(e,s,t,i,a,o,r){const l=e.x*U,h=e.y*U,c=r?1.9:1;let m=46;s==="foam"?m=54:s==="turbo"?m=40:s==="polish"&&(m=50);const d=m*i*this.uvScaleFactor*(r?1.2:1),p=d*d,g=Math.max(0,Math.floor(l-d)),v=Math.min(U-1,Math.ceil(l+d)),y=Math.max(0,Math.floor(h-d)),S=Math.min(U-1,Math.ceil(h+d));let P=0,B=!1,O=0;for(let G=y;G<=S;G++){const F=G-h;for(let D=g;D<=v;D++){const R=D-l,_=R*R+F*F;if(_>p)continue;const A=1-Math.sqrt(_)/d,k=A*A*t*c,C=G*U+D,$=this.areaWeight[C],I=this.mud[C],W=this.rust[C],q=this.foam[C];if(s==="water"){const V=k*30*a,te=Math.max(0,I-V),se=q>.12?18*o:4.8,j=k*se*a,Y=Math.max(0,W-j),Q=Math.max(0,q-k*9*a);W>.15&&q<=.12&&(B=!0);const ie=I-te,K=W-Y;if(ie>0||K>0||q!==Q){this.mud[C]=te,this.rust[C]=Y,this.foam[C]=Q;const oe=C*4;this.maskBytes[oe]=te*255|0,this.maskBytes[oe+1]=Y*255|0,this.maskBytes[oe+2]=Q*255|0;const He=(ie+K*1.35)*$;this.currentDirtSum=Math.max(0,this.currentDirtSum-He),P+=ie+K*1.35,this.dirtyVisual=!0}}else if(s==="foam"){const V=Math.min(1,q+k*9.5*o),te=k*3.4*o,se=k*2.6*o,j=Math.max(0,W-te),Y=Math.max(0,I-se);V>.01&&(this.hasActiveFoam=!0);const Q=I-Y,ie=W-j;if(Q>0||ie>0||V!==q){this.mud[C]=Y,this.rust[C]=j,this.foam[C]=V;const K=C*4;this.maskBytes[K]=Y*255|0,this.maskBytes[K+1]=j*255|0,this.maskBytes[K+2]=V*255|0;const oe=(Q+ie*1.35)*$;this.currentDirtSum=Math.max(0,this.currentDirtSum-oe),P+=Q+ie*1.35,this.dirtyVisual=!0}}else if(s==="turbo"){const V=k*32*a,te=k*19*a*(q>.1?1.5:1),se=Math.max(0,I-V),j=Math.max(0,W-te),Y=Math.max(0,q-k*9.5),Q=I-se,ie=W-j;if(Q>0||ie>0||q!==Y){this.mud[C]=se,this.rust[C]=j,this.foam[C]=Y;const K=C*4;this.maskBytes[K]=se*255|0,this.maskBytes[K+1]=j*255|0,this.maskBytes[K+2]=Y*255|0;const oe=(Q+ie*1.35)*$;this.currentDirtSum=Math.max(0,this.currentDirtSum-oe),P+=Q+ie*1.35,this.dirtyVisual=!0}}else if(s==="polish"&&I<.25&&W<.25){const V=Math.max(0,I-k*4.5),te=Math.max(0,W-k*3.5),se=I-V+(W-te)*1.35;if(se>0){this.mud[C]=V,this.rust[C]=te;const Q=C*4;this.maskBytes[Q]=V*255|0,this.maskBytes[Q+1]=te*255|0,this.currentDirtSum=Math.max(0,this.currentDirtSum-se*$),P+=se,this.dirtyVisual=!0}const j=this.polish[C],Y=Math.min(1,j+k*7.2);Y>j&&(this.polish[C]=Y,this.maskBytes[C*4+3]=Y*255|0,this.polishSum+=(Y-j)*$,O+=Y-j,this.dirtyVisual=!0)}}}this.applyWetness(e,d/U,s,t);let L=!1;return this.cleaned||(this.cleanProgress=Math.min(1,1-this.currentDirtSum/this.initialDirtSum),this.cleanProgress>=.85&&(this.snapClean(),L=!0)),this.polishProgress=Math.min(1,this.polishSum/Math.max(.001,this.totalAreaWeight*.45)),{dirtRemoved:P,rustHit:B,justCleaned:L,polishedAmt:O}}applyWetness(e,s,t,i){const a=e.x*ce,o=e.y*ce,r=Math.max(1.5,s*ce*1.35),l=Math.max(0,Math.floor(a-r)),h=Math.min(ce-1,Math.ceil(a+r)),c=Math.max(0,Math.floor(o-r)),m=Math.min(ce-1,Math.ceil(o+r)),d=t==="polish"?-i*2.5:i*9;for(let p=c;p<=m;p++)for(let g=l;g<=h;g++){const v=g-a,y=p-o,S=Math.sqrt(v*v+y*y)/r;if(S>1)continue;const P=p*ce+g;this.wet[P]=Math.min(1,Math.max(0,this.wet[P]+d*(1-S*S)))}this.anyWet=!0}updateWetness(e){if(!this.anyWet||(this.wetSyncAccum+=e,this.wetSyncAccum<.05))return;const s=this.wetSyncAccum;this.wetSyncAccum=0;let t=!1;const i=s*Gs;for(let a=0;a<this.wet.length;a++){const o=this.wet[a];if(o<=0){this.wetBytes[a]=0;continue}const r=Math.max(0,o-i);this.wet[a]=r,this.wetBytes[a]=r*255|0,r>0&&(t=!0)}this.anyWet=t,this.wetTexture.needsUpdate=!0}snapClean(){this.cleaned=!0,this.cleanProgress=1,this.currentDirtSum=0,this.mud.fill(0),this.rust.fill(0),this.foam.fill(0),this.hasActiveFoam=!1,this.cleanSweepTimer=1,this.popScaleTimer=1,this.dirtyVisual=!0,this.syncTexture()}update(e,s,t){if(this.updateWetness(e),this.hasActiveFoam){let i=!1;const a=U*U;for(let o=0;o<a;o++){const r=this.foam[o];if(r>.005){if(this.rust[o]>.01){const h=Math.min(this.rust[o],r*e*.16);this.rust[o]-=h,this.maskBytes[o*4+1]=this.rust[o]*255|0,this.currentDirtSum=Math.max(0,this.currentDirtSum-h*1.35*this.areaWeight[o])}const l=Math.max(0,r-e*.05);this.foam[o]=l,this.maskBytes[o*4+2]=l*255|0,l>.005&&(i=!0),this.dirtyVisual=!0}}this.hasActiveFoam=i,this.cleaned||(this.cleanProgress=Math.min(1,1-this.currentDirtSum/this.initialDirtSum),this.cleanProgress>=.85&&this.snapClean())}if(this.cleanSweepTimer>0&&(this.cleanSweepTimer=Math.max(0,this.cleanSweepTimer-e*1.35)),this.popScaleTimer>0){this.popScaleTimer=Math.max(0,this.popScaleTimer-e*3);const i=1+Math.sin(this.popScaleTimer*Math.PI)*.045;this.mesh.scale.setScalar(i)}else this.mesh.scale.x!==1&&this.mesh.scale.setScalar(1);this.uniforms.uRadarPulse.value=this.cleaned?0:t,this.uniforms.uCleanSweep.value=this.cleanSweepTimer,this.uniforms.uTime.value=s,this.dirtyVisual&&(this.maskTexture.needsUpdate=!0,this.dirtyVisual=!1)}syncTexture(){const e=this.maskBytes,s=U*U;for(let t=0;t<s;t++){const i=t*4;e[i]=Math.min(255,Math.round(this.mud[t]*255)),e[i+1]=Math.min(255,Math.round(this.rust[t]*255)),e[i+2]=Math.min(255,Math.round(this.foam[t]*255)),e[i+3]=Math.min(255,Math.round(this.polish[t]*255))}this.maskTexture.needsUpdate=!0}computeAreaWeights(e){const s=e.getAttribute("position"),t=e.getAttribute("uv");if(!s||!t){this.areaWeight.fill(1),this.totalAreaWeight=this.areaWeight.length;return}const i=e.getIndex(),a=Math.floor(i?i.count/3:s.count/3),o=new M,r=new M,l=new M,h=new M,c=new M;let m=0;for(let d=0;d<a;d++){const p=i?i.getX(d*3):d*3,g=i?i.getX(d*3+1):d*3+1,v=i?i.getX(d*3+2):d*3+2;o.fromBufferAttribute(s,p),r.fromBufferAttribute(s,g),l.fromBufferAttribute(s,v),h.subVectors(r,o),c.subVectors(l,o);const y=h.cross(c),S=y.length()*.5;if(S<1e-7)continue;const P=y.y/(S*2),B=(o.y+r.y+l.y)/3;if(P<-.52||B<.08&&P<-.15)continue;const O=t.getX(p),L=t.getY(p),G=t.getX(g),F=t.getY(g),D=t.getX(v),R=t.getY(v),_=Math.max(0,Math.min(U-1,Math.floor(Math.min(O,G,D)*U))),A=Math.max(0,Math.min(U-1,Math.floor(Math.max(O,G,D)*U))),k=Math.max(0,Math.min(U-1,Math.floor(Math.min(L,F,R)*U))),C=Math.max(0,Math.min(U-1,Math.floor(Math.max(L,F,R)*U))),$=(A-_+1)*(C-k+1),I=S/$;for(let W=k;W<=C;W++){const q=W*U;for(let V=_;V<=A;V++)this.areaWeight[q+V]+=I}m+=S}m<1e-5&&(this.areaWeight.fill(1),m=this.areaWeight.length),this.totalAreaWeight=m}dispose(){this.mesh.geometry.dispose(),this.material.dispose(),this.maskTexture.dispose(),this.wetTexture.dispose()}}function Vs(u){const e=u.length,s=Math.ceil(Math.sqrt(e)),t=Math.ceil(e/s),i=.015,a=u.map(d=>{const p=d.index?d.toNonIndexed():d.clone();return p.getAttribute("normal")||p.computeVertexNormals(),p});let o=0;for(const d of a)o+=d.getAttribute("position").count;const r=new Float32Array(o*3),l=new Float32Array(o*3),h=new Float32Array(o*2);let c=0;for(let d=0;d<e;d++){const p=a[d],g=p.getAttribute("position"),v=p.getAttribute("normal"),y=p.getAttribute("uv"),S=d%s,P=Math.floor(d/s),B=S/s+i/s,O=(1-2*i)/s,L=P/t+i/t,G=(1-2*i)/t,F=g.count;for(let D=0;D<F;D++){const R=(c+D)*3,_=(c+D)*2;r[R]=g.getX(D),r[R+1]=g.getY(D),r[R+2]=g.getZ(D),l[R]=v.getX(D),l[R+1]=v.getY(D),l[R+2]=v.getZ(D);const A=y?(y.getX(D)%1+1)%1:.5,k=y?(y.getY(D)%1+1)%1:.5;h[_]=B+A*O,h[_+1]=L+k*G}c+=F,p.dispose()}const m=new Se;return m.setAttribute("position",new ae(r,3)),m.setAttribute("normal",new ae(l,3)),m.setAttribute("uv",new ae(h,2)),m.computeBoundingSphere(),m.computeBoundingBox(),m}function f(u,e,s,t){const i=new _e,a=new M(...e??[0,0,0]),o=new Re().setFromEuler(new Ae(...s??[0,0,0])),r=new M(1,1,1);return i.compose(a,o,r),u.applyMatrix4(i),u}function Z(u,e=32){const s=u.map(([t,i])=>new J(Math.max(.002,t),i));return new Be(s,e)}function Ce(u,e,s=26,t=12){const i=new Je(u.map(a=>new M(...a)));return new Ue(i,s,e,t,!1)}function gt(u,e,s,t=.024){const i=[];for(let a=0;a<u;a++){const o=a*Math.PI*2/u;i.push(f(new re(t,8,6),[Math.cos(o)*e,s,Math.sin(o)*e]))}return i}function Ns(u){const e=new he,s=[],t=(l,h,c,m,d,p,g,v,y)=>{const S=c.length===1?c[0]:Vs(c),P=new Hs({id:`${u.id}-${l}`,name:h,geometry:S,materialStyle:m,surfaceType:d,metalness:p,roughness:g,mudIntensity:Math.min(1,u.mudIntensity*(y?.mudScale??1)),rustIntensity:Math.min(1,u.rustIntensity*(y?.rustScale??1)),rustType:u.rustType,opacity:y?.opacity,transparent:y?.transparent,bumpScale:y?.bumpScale,seedOffset:v});e.add(P.mesh),s.push(P)};switch(u.id){case"brass-lantern":{const l=Me("brass"),h=new x(Z([[.01,.42],[.24,.42],[.22,.56],[.14,.66],[.12,.78],[.04,.8],[.035,.9],[.005,.91]],20),new z({map:l.map,metalness:.92,roughness:.22}));e.add(h);const c=[Z([[.01,0],[.64,0],[.67,.05],[.65,.11],[.57,.15],[.56,.2],[.54,.36],[.58,.4],[.48,.45],[.01,.45]],32),f(new E(.565,.024,10,32),[0,.16,0],[Math.PI/2,0,0]),f(new E(.555,.022,10,32),[0,.39,0],[Math.PI/2,0,0]),f(new T(.065,.075,.14,14),[.54,.3,.18],[0,0,-.55]),...gt(10,.56,.28,.022)];t("base","Riveted Brass Base",c,"brass","metal",.9,.22,1,{rustScale:.35});const m=Z([[.34,.44],[.4,.54],[.45,.72],[.46,.9],[.43,1.1],[.37,1.24],[.32,1.3]],36);t("globe","Glass Chimney",[m],"glass","glass",.18,.09,2,{transparent:!0,opacity:.78,mudScale:.96,bumpScale:.008});const d=[];for(let g=0;g<6;g++){const v=g*Math.PI*2/6+Math.PI/6,y=.52,S=.49;d.push(Ce([[Math.cos(v)*S,.41,Math.sin(v)*S],[Math.cos(v)*y,.66,Math.sin(v)*y],[Math.cos(v)*y,1.06,Math.sin(v)*y],[Math.cos(v)*S,1.32,Math.sin(v)*S]],.028,16,8)),d.push(f(new T(.044,.044,.06,10),[Math.cos(v)*S,.44,Math.sin(v)*S]),f(new T(.044,.044,.06,10),[Math.cos(v)*S,1.28,Math.sin(v)*S]))}d.push(f(new E(.515,.024,10,36),[0,.68,0],[Math.PI/2,0,0]),f(new E(.515,.024,10,36),[0,1.04,0],[Math.PI/2,0,0])),t("cage","Forged Guard Cage",d,"bronze","metal",.88,.25,3);const p=[Z([[.52,1.28],[.61,1.32],[.6,1.37],[.49,1.46],[.36,1.56],[.27,1.6],[.28,1.72],[.32,1.75],[.24,1.82],[.14,1.88],[.01,1.9]],32),f(new E(.59,.022,10,36),[0,1.34,0],[Math.PI/2,0,0]),...gt(10,.44,1.49,.02),f(new T(.055,.055,.1,12),[-.15,1.84,0],[0,0,Math.PI/2]),f(new T(.055,.055,.1,12),[.15,1.84,0],[0,0,Math.PI/2]),f(new E(.18,.034,12,28),[0,2.02,0],[0,0,0])];t("cap","Chimney Crown & Ring",p,"brass","metal",.9,.2,4);break}case"vintage-kettle":{const l=[f(new E(.58,.055,12,32),[0,.15,0],[Math.PI/2,0,0]),f(new E(.32,.032,10,24),[0,.15,0],[Math.PI/2,0,0])];for(let A=0;A<4;A++){const k=A*Math.PI/2+Math.PI/4;l.push(f(new T(.055,.08,.2,12),[Math.cos(k)*.56,.1,Math.sin(k)*.56]),f(new b(.55,.04,.05),[Math.cos(k)*.28,.15,Math.sin(k)*.28],[0,-k,0]))}t("stand","Forged Iron Trivet",l,"darkIron","metal",.78,.38,11);const h=[Z([[.01,.19],[.62,.19],[.75,.34],[.77,.48],[.73,.66],[.57,.96],[.37,1.13],[.42,1.19],[.34,1.2]],36),f(new E(.74,.022,10,36),[0,.48,0],[Math.PI/2,0,0])];t("body","Crimson Enamel Body",h,"crimsonEnamel","ceramic",.24,.16,12);const c=new Je([new M(.54,.45,0),new M(.88,.58,0),new M(1.04,.94,0),new M(1.15,1.2,0)]),m=c.getPoint(.14),d=c.getTangent(.14).normalize(),p=new Ae().setFromQuaternion(new Re().setFromUnitVectors(new M(0,0,1),d)),g=c.getPoint(1),v=c.getTangent(1).normalize(),y=new Ae().setFromQuaternion(new Re().setFromUnitVectors(new M(0,0,1),v)),S=c.getPoint(.32),P=c.getTangent(.32).normalize(),B=new Ae().setFromQuaternion(new Re().setFromUnitVectors(new M(0,0,1),P)),O=new z({color:3809299,metalness:.72,roughness:.48,side:Ge}),L=new x(new Ue(c,24,.076,16,!1),O);e.add(L);const G=new x(f(new ge(.082,16),[S.x,S.y,S.z],[B.x,B.y,B.z]),new z({color:1707528,metalness:.35,roughness:.85,side:pe}));e.add(G);const F=[new Ue(c,28,.092,18,!1),f(new E(.102,.024,10,22),[m.x,m.y,m.z],[p.x,p.y,p.z]),f(new E(.084,.018,12,24),[g.x,g.y,g.z],[y.x,y.y,y.z])];t("spout","Copper Gooseneck Spout",F,"copper","metal",.9,.2,13);const D=Z([[.39,1.18],[.35,1.28],[.2,1.34],[.06,1.38],[.12,1.46],[.1,1.54],[.01,1.56]],28);t("lid","Brass Lid & Finial",[D],"brass","metal",.9,.18,14);const R=Ce([[-.44,.98,0],[-.6,1.48,0],[-.25,1.74,0],[.25,1.74,0],[.6,1.48,0],[.44,.98,0]],.042,30,12),_=f(Z([[.06,-.28],[.09,-.2],[.095,0],[.09,.2],[.06,.28]],18),[0,1.74,0],[0,0,Math.PI/2]);t("handle","Oak & Brass Handle",[R,_],"oakWood","wood",.14,.52,15);break}case"terracotta-amphora":{const l=[Z([[.01,0],[.58,0],[.56,.1],[.46,.16],[.36,.28],[.34,.38],[.44,.44]],28),f(new E(.46,.032,10,28),[0,.15,0],[Math.PI/2,0,0])];t("pedestal","Carved Marble Foot",l,"marble","stone",.08,.36,21);const h=Z([[.36,.42],[.56,.64],[.7,.96],[.68,1.18],[.54,1.4],[.32,1.58],[.28,1.76]],36);t("vase","Cobalt Glazed Body",[h],"cobaltCeramic","ceramic",.14,.15,22);const c=Ce([[-.56,1.24,0],[-.88,1.44,0],[-.8,1.78,0],[-.32,1.79,0]],.068,26,14),m=Ce([[.56,1.24,0],[.88,1.44,0],[.8,1.78,0],[.32,1.79,0]],.068,26,14);t("handles","Twin Scroll Handles",[c,m,f(new re(.095,12,10),[-.56,1.24,0]),f(new re(.095,12,10),[.56,1.24,0])],"brass","metal",.88,.22,23);const d=new x(Z([[.27,1.86],[.24,1.56],[.01,1.48]],24),new z({color:1448998,metalness:.12,roughness:.72,side:pe}));e.add(d);const p=[Z([[.28,1.74],[.48,1.88],[.5,1.98],[.36,2],[.26,1.84]],32),f(new E(.49,.026,10,32),[0,1.94,0],[Math.PI/2,0,0])];t("rim","Flared Brass Rim",p,"brass","metal",.9,.2,24);break}case"bronze-cannon":{const l=[f(new b(.18,.56,1.5),[-.42,.44,.05]),f(new b(.18,.56,1.5),[.42,.44,.05]),f(new b(.18,.16,.55),[-.42,.78,.34]),f(new b(.18,.16,.55),[.42,.78,.34]),f(new b(.96,.18,1.4),[0,.26,.05]),f(new b(.76,.3,.36),[0,.45,-.35])];t("carriage","Oak Gun Carriage",l,"oakWood","wood",.1,.62,31);const h=[f(new T(.085,.085,1.3,14),[0,.22,.48],[0,0,Math.PI/2]),f(new T(.085,.085,1.3,14),[0,.22,-.44],[0,0,Math.PI/2])],c=[[-.58,.22,.48],[.58,.22,.48],[-.58,.22,-.44],[.58,.22,-.44]];for(const[v,y,S]of c)h.push(f(new T(.23,.23,.14,22),[v,y,S],[0,0,Math.PI/2]),f(new T(.09,.09,.19,12),[v,y,S],[0,0,Math.PI/2]));t("wheels","Iron Truck Wheels",h,"darkIron","metal",.82,.34,32);const m=Z([[.01,-.96],[.14,-.92],[.18,-.82],[.11,-.73],[.33,-.68],[.35,-.58],[.3,-.2],[.24,.46],[.21,.88],[.27,.96],[.27,1.08],[.14,1.08],[.13,.84]],32),d=f(m,[0,.94,.06],[Math.PI/2-.14,0,0]);t("barrel","Cast Bronze Barrel",[d],"bronze","metal",.9,.22,33);const p=new x(f(Z([[.136,1.07],[.128,.56],[.01,.52]],24),[0,.94,.06],[Math.PI/2-.14,0,0]),new z({color:1446673,metalness:.45,roughness:.85,side:pe}));e.add(p);const g=[f(new E(.325,.038,12,28),[0,.87,-.42],[-.14,0,0]),f(new E(.285,.036,12,28),[0,.94,.05],[-.14,0,0]),f(new E(.235,.034,12,28),[0,1.02,.62],[-.14,0,0]),f(new T(.09,.09,1.06,14),[0,.9,.02],[0,0,Math.PI/2]),f(new E(.08,.024,8,16),[-.13,1.18,.06],[0,Math.PI/2,0]),f(new E(.08,.024,8,16),[.13,1.18,.06],[0,Math.PI/2,0])];t("bands","Brass Sighting Bands",g,"brass","metal",.92,.16,34);break}case"classic-wheel":{const l=f(new E(.84,.26,24,42),[0,1.12,0]);t("tire","Treaded Rally Tire",[l],"rubber","rubber",.06,.78,41,{bumpScale:.035});const h=[f(new E(.6,.092,18,40),[0,1.12,0]),f(new T(.58,.58,.36,36,1,!0),[0,1.12,0],[Math.PI/2,0,0])];for(let g=0;g<16;g++){const v=g*Math.PI*2/16;h.push(f(new re(.022,8,6),[Math.cos(v)*.56,1.12+Math.sin(v)*.56,.09]))}t("rim","Chrome Rim Barrel",h,"chrome","metal",.96,.12,42);const c=new x(f(new T(.568,.568,.35,32,1,!0),[0,1.12,0],[Math.PI/2,0,0]),new z({color:2501170,metalness:.72,roughness:.44,side:Ge}));e.add(c);const m=[];for(let g=0;g<8;g++){const v=g*Math.PI*2/8;m.push(f(new b(.11,.52,.14),[Math.cos(v)*.34,1.12+Math.sin(v)*.34,.05],[0,0,v-Math.PI/2]))}t("spokes","Alloy Rally Spokes",m,"tealEnamel","metal",.8,.2,43);const d=[f(new T(.22,.26,.24,24),[0,1.12,.08],[Math.PI/2,0,0]),f(new b(.32,.06,.07),[0,1.12,.21])];for(let g=0;g<5;g++){const v=g*Math.PI*2/5;d.push(f(new T(.038,.038,.12,6),[Math.cos(v)*.14,1.12+Math.sin(v)*.14,.18],[Math.PI/2,0,0]))}t("hubcap","Brass Center Hub",d,"brass","metal",.94,.14,44);const p=[f(new b(1.18,.12,.68),[0,.06,0]),f(new b(.16,.34,.52),[-.46,.24,0],[0,0,-.35]),f(new b(.16,.34,.52),[.46,.24,0],[0,0,.35])];t("cradle","Steel Display Cradle",p,"darkIron","metal",.76,.34,45);break}case"iron-anchor":{const l=Ce([[-.92,.72,0],[-.64,.26,0],[0,.12,0],[.64,.26,0],[.92,.72,0]],.105,32,14),h=f(new we(.23,.44,4),[-.94,.8,0],[0,Math.PI/4,.42]),c=f(new we(.23,.44,4),[.94,.8,0],[0,Math.PI/4,-.42]);t("flukes","Forged Fluke Arms",[l,h,c],"darkIron","metal",.84,.3,51);const m=[f(new T(.1,.16,1.72,18),[0,.96,0]),f(new re(.18,18,14),[0,.16,0]),f(new E(.145,.028,10,22),[0,.95,0],[Math.PI/2,0,0])];t("shank","Central Iron Shank",m,"bronze","metal",.88,.26,52);const d=[f(new b(1.58,.22,.24),[0,1.58,0]),f(new b(.09,.26,.28),[-.54,1.58,0]),f(new b(.09,.26,.28),[.54,1.58,0]),f(new b(.09,.26,.28),[-.22,1.58,0]),f(new b(.09,.26,.28),[.22,1.58,0])];t("stock","Oak Cross-Stock",d,"oakWood","wood",.12,.56,53);const p=[f(new E(.24,.056,14,30),[0,1.98,0]),f(new T(.135,.135,.2,16),[0,1.76,0])];t("shackle","Brass Mooring Ring",p,"brass","metal",.92,.16,54);break}case"brass-astrolabe":{const l=[Z([[.01,0],[.66,0],[.64,.1],[.5,.16],[.45,.24],[.24,.3],[.22,.44],[.32,.5]],32),f(new E(.5,.025,10,32),[0,.16,0],[Math.PI/2,0,0])];t("pedestal","Marble Pedestal",l,"marble","stone",.08,.28,61);const h=[f(new E(.76,.075,18,44),[0,1.24,0]),f(new E(.64,.036,12,40),[0,1.24,0])];t("meridian","Meridian Brass Ring",h,"brass","metal",.94,.15,62);const c=[f(new E(.56,.042,14,40),[0,1.24,0],[.42,.55,0]),f(new E(.46,.035,12,36),[0,1.24,0],[-.52,-.4,.3]),f(new E(.32,.028,12,32),[0,1.24,0],[Math.PI/2,0,0])];t("ecliptic","Celestial Armillary Rings",c,"copper","metal",.92,.17,63);const m=[f(new b(1.42,.08,.06),[0,1.24,0],[0,0,.52]),f(new re(.145,22,18),[0,1.24,0]),f(new T(.035,.035,1.48,12),[0,1.24,0],[0,0,-.45])];t("alidade","Engraved Alidade & Core",m,"chrome","metal",.95,.13,64);const d=[f(new we(.22,.26,8),[0,2.08,0]),f(new E(.14,.034,12,28),[0,2.26,0])];t("crown","Throne & Finial Ring",d,"brass","metal",.94,.16,65);break}case"steam-locomotive":default:{const l=[f(new b(.86,.22,2.15),[0,.34,0]),f(new we(.42,.46,4),[0,.24,1.22],[Math.PI/2,Math.PI/4,0]),f(new b(.94,.12,.16),[0,.34,-1.1]),f(new T(.08,.08,.14,12),[-.32,.34,1.12],[Math.PI/2,0,0]),f(new T(.08,.08,.14,12),[.32,.34,1.12],[Math.PI/2,0,0])];t("chassis","Iron Frame & Cowcatcher",l,"darkIron","metal",.82,.32,71);const h=[],c=[-.68,0,.68];for(const v of c)for(const y of[-1,1])h.push(f(new T(.28,.28,.12,24),[y*.46,.28,v],[0,0,Math.PI/2]),f(new E(.24,.032,8,24),[y*.51,.28,v],[0,Math.PI/2,0]));h.push(f(new b(.06,.08,1.58),[-.55,.28,0]),f(new b(.06,.08,1.58),[.55,.28,0])),t("wheels","Spoked Drive Wheels",h,"crimsonEnamel","metal",.65,.22,72);const m=[f(new T(.38,.38,1.38,32),[0,.82,.3],[Math.PI/2,0,0]),f(new re(.36,24,16),[0,.82,.98]),f(new E(.39,.024,10,32),[0,.82,-.1]),f(new E(.39,.024,10,32),[0,.82,.45]),f(new T(.11,.13,.16,16),[0,1.08,1.05],[Math.PI/2,0,0])];t("boiler","Riveted Brass Boiler",m,"brass","metal",.92,.17,73);const d=[f(Z([[.12,0],[.1,.28],[.21,.48],[.19,.55],[.1,.52]],24),[0,1.14,.72]),f(new T(.16,.19,.25,22),[0,1.24,.16]),f(new re(.165,18,14),[0,1.36,.16])];t("stack","Smokestack & Steam Dome",d,"copper","metal",.9,.2,74);const p=new x(f(Z([[.104,.52],[.088,.16],[.01,.14]],20),[0,1.14,.72]),new z({color:1446673,metalness:.22,roughness:.92,side:pe}));e.add(p);const g=[f(new b(.86,.78,.68),[0,.86,-.68]),f(new b(1,.1,.84),[0,1.3,-.68])];t("cab","Teal Engineer Cab",g,"tealEnamel","metal",.6,.22,75);break}}const i=new kt().setFromObject(e),a=new M,o=new M;i.getSize(a),i.getCenter(o),Math.abs(i.min.y)>.001&&(e.position.y-=i.min.y,o.y-=i.min.y);const r=Math.max(.85,Math.max(a.x,a.y,a.z)*.58);return{group:e,parts:s,radius:r,centerY:o.y}}const Xe=44,qs=`
  varying vec2 vUv;
  varying vec3 vNormalV;
  varying vec3 vViewDir;
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vNormalV = normalize(normalMatrix * normal);
    vViewDir = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`,Xs=`
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uOpacity;
  uniform float uSpiral;
  uniform float uBreakup;
  varying vec2 vUv;
  varying vec3 vNormalV;
  varying vec3 vViewDir;

  float hash(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
  }

  void main() {
    // vUv.y: 0 = nozzle, 1 = impact.  Streaks rush toward the target.
    float around = vUv.x * 12.0 + vUv.y * uSpiral * 9.0;
    float flow1 = noise(vec2(around, vUv.y * 6.0 - uTime * 17.0));
    float flow2 = noise(vec2(around * 2.3 + 3.7, vUv.y * 13.0 - uTime * 27.0));
    float flow3 = noise(vec2(around * 4.7 + 9.1, vUv.y * 22.0 - uTime * 39.0));
    float streaks = smoothstep(0.3, 0.9, flow1 * 0.5 + flow2 * 0.35 + flow3 * 0.25);

    // The jet tears apart into droplets further from the nozzle
    float tear = noise(vec2(around * 3.0, vUv.y * 30.0 - uTime * 32.0));
    float breakMask = mix(1.0, smoothstep(0.35, 0.65, tear), smoothstep(0.25, 1.0, vUv.y) * uBreakup);

    vec3 n = normalize(vNormalV);
    float facing = abs(dot(n, normalize(vViewDir)));
    float fresnel = pow(max(0.0, facing), 0.7);
    float rim = pow(max(0.0, 1.0 - facing), 3.0);
    // Fake sun glint running down the stream
    vec3 l = normalize(vec3(0.4, 0.8, 0.45));
    float glint = pow(max(0.0, dot(reflect(-normalize(vViewDir), n), l)), 24.0);

    float tipFade = smoothstep(0.0, 0.05, vUv.y) * smoothstep(1.0, 0.78, vUv.y);
    vec3 col = mix(uColorA, uColorB, streaks) + glint * 1.1 + rim * 0.2;
    float alpha = (0.28 + streaks * 0.62) * fresnel * tipFade * breakMask * uOpacity + glint * 0.32 * tipFade;
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(col, min(alpha, 0.92));
  }
`,$s=`
  uniform float uTime;
  uniform vec3 uColor;
  uniform float uOpacity;
  varying vec2 vUv;

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    if (r > 1.0) discard;
    float ang = atan(p.y, p.x);

    // Smooth silky mist ring + delicate fluid ripple waves (zero noisy spokes!)
    float wave = 0.72 + 0.28 * sin(ang * 6.0 + uTime * 11.0) * cos(ang * 4.0 - uTime * 8.0);
    float mistRing = exp(-pow((r - 0.52) * 3.6, 2.0)) * wave * 0.42;

    float ripples = 0.0;
    for (int k = 0; k < 2; k++) {
      float ph = fract(uTime * 2.0 + float(k) * 0.5);
      float rr = 0.20 + ph * 0.74;
      ripples += exp(-pow((r - rr) * 18.0, 2.0)) * (1.0 - ph) * 0.36;
    }

    float edge = smoothstep(1.0, 0.55, r);
    float alpha = (mistRing + ripples) * edge * uOpacity;
    if (alpha < 0.008) discard;
    gl_FragColor = vec4(uColor, min(alpha, 0.58));
  }
`,Ys=`
  uniform float uTime;
  uniform vec3 uColor;
  uniform float uOpacity;
  varying vec2 vUv;

  void main() {
    // Smooth flowing radial water mist veil (zero choppy flickering hash blades!)
    float ang = vUv.x * 6.2831853;
    float flow = 0.65 + 0.35 * sin(ang * 8.0 + uTime * 9.0) * sin(vUv.y * 12.0 - uTime * 24.0);
    float veil = smoothstep(0.0, 0.18, vUv.y) * smoothstep(1.0, 0.22, vUv.y);
    float alpha = veil * flow * uOpacity * 0.36;
    if (alpha < 0.008) discard;
    gl_FragColor = vec4(uColor, alpha);
  }
`,Qs=`
  attribute float aSeed;
  uniform vec3 uTip;
  uniform vec3 uImpact;
  uniform vec3 uSide;
  uniform vec3 uUp;
  uniform float uTime;
  uniform float uSpread;
  uniform float uScale;
  varying float vFade;
  void main() {
    float speed = 3.2 + fract(aSeed * 13.37) * 1.8;
    float t = fract(aSeed * 7.13 + uTime * speed);
    float ang = aSeed * 61.7;
    vec2 off = vec2(cos(ang), sin(ang)) * (0.15 + fract(aSeed * 3.1) * 0.65) * uSpread * t;
    vec3 p = mix(uTip, uImpact, t) + uSide * off.x + uUp * off.y;
    vFade = smoothstep(0.0, 0.14, t) * smoothstep(1.0, 0.78, t);
    vec4 mv = viewMatrix * vec4(p, 1.0);
    gl_PointSize = (0.009 + fract(aSeed * 5.3) * 0.011) * uScale / max(0.3, -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`,js=`
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vFade;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c) * 2.0;
    if (d > 1.0) discard;
    float a = smoothstep(1.0, 0.25, d) * vFade * uOpacity * 0.55;
    gl_FragColor = vec4(uColor, a);
  }
`,Ks={water:{a:"#38b6f0",b:"#f2fbff",mistA:"#9ad9fb",mistB:"#ffffff",impact:"#e6f8ff",spiral:.08,mistSpiral:.05,width:1.1,breakup:.55},foam:{a:"#cbe9fb",b:"#ffffff",mistA:"#eef8ff",mistB:"#ffffff",impact:"#ffffff",spiral:.15,mistSpiral:.15,width:1.45,breakup:.9},turbo:{a:"#f59e0b",b:"#fff7cc",mistA:"#7dd3fc",mistB:"#ffffff",impact:"#fff2a8",spiral:1.65,mistSpiral:1.25,width:.92,breakup:.3}};class Js{constructor(){n(this,"group",new he);n(this,"coreMesh");n(this,"mistMesh");n(this,"impactMesh");n(this,"crownMesh");n(this,"drops");n(this,"coreMat");n(this,"mistMat");n(this,"impactMat");n(this,"crownMat");n(this,"dropMat");n(this,"tmpDir",new M);n(this,"tmpLook",new M);const e=(l,h)=>{const c=new T(l,h,1,24,6,!0);return c.translate(0,.5,0),c.rotateX(Math.PI/2),c},s=(l,h,c)=>new ee({transparent:!0,depthWrite:!1,side:pe,uniforms:{uTime:{value:0},uColorA:{value:new N(l)},uColorB:{value:new N(h)},uOpacity:{value:c},uSpiral:{value:0},uBreakup:{value:.5}},vertexShader:qs,fragmentShader:Xs});this.coreMat=s("#38bdf8","#ffffff",.92),this.mistMat=s("#7dd3fc","#e0f2fe",.4),this.coreMesh=new x(e(.075,.012),this.coreMat),this.mistMesh=new x(e(.26,.02),this.mistMat);const t=`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,i=l=>new ee({transparent:!0,depthWrite:!1,side:pe,uniforms:{uTime:{value:0},uColor:{value:new N("#e0f7ff")},uOpacity:{value:.85}},vertexShader:t,fragmentShader:l});this.impactMat=i($s),this.impactMesh=new x(new ne(.5,.5),this.impactMat),this.crownMat=i(Ys);const a=new T(.2,.045,.16,28,1,!0);a.translate(0,.08,0),a.rotateX(Math.PI/2),this.crownMesh=new x(a,this.crownMat);const o=new Float32Array(Xe);for(let l=0;l<Xe;l++)o[l]=Math.random();const r=new Se;r.setAttribute("position",new ae(new Float32Array(Xe*3),3)),r.setAttribute("aSeed",new ae(o,1)),this.dropMat=new ee({transparent:!0,depthWrite:!1,uniforms:{uTip:{value:new M},uImpact:{value:new M},uSide:{value:new M(1,0,0)},uUp:{value:new M(0,1,0)},uTime:{value:0},uSpread:{value:.12},uScale:{value:900},uColor:{value:new N("#d8f3ff")},uOpacity:{value:.85}},vertexShader:Qs,fragmentShader:js}),this.drops=new je(r,this.dropMat),this.drops.frustumCulled=!1,this.group.add(this.mistMesh,this.coreMesh,this.drops,this.impactMesh,this.crownMesh),this.group.visible=!1}update(e,s,t,i,a,o,r,l){const h=e&&a!=="polish";if(this.group.visible=h,!h)return;const c=Ks[a],m=Math.max(.22,s.distanceTo(t));this.coreMat.uniforms.uColorA.value.set(a==="water"&&l?"#0284c7":c.a),this.coreMat.uniforms.uColorB.value.set(c.b),this.mistMat.uniforms.uColorA.value.set(c.mistA),this.mistMat.uniforms.uColorB.value.set(c.mistB),this.impactMat.uniforms.uColor.value.set(c.impact),this.crownMat.uniforms.uColor.value.set(c.impact),this.dropMat.uniforms.uColor.value.set(a==="turbo"?"#fff3c4":"#dff5ff"),this.coreMat.uniforms.uSpiral.value=a==="water"&&l?.55:c.spiral,this.mistMat.uniforms.uSpiral.value=c.mistSpiral,this.coreMat.uniforms.uBreakup.value=c.breakup*.4,this.mistMat.uniforms.uBreakup.value=c.breakup;for(const y of[this.coreMat,this.mistMat,this.impactMat,this.crownMat,this.dropMat])y.uniforms.uTime.value=o;const d=c.width*(.85+r*.24)*(l?1.22:1),p=1+Math.sin(o*64)*.06+Math.sin(o*23)*.03;this.coreMesh.position.copy(s),this.coreMesh.lookAt(t),this.coreMesh.scale.set(d*p,d*p,m),this.mistMesh.position.copy(s),this.mistMesh.lookAt(t),this.mistMesh.scale.set(d*1.1*p,d*1.1*p,m);const g=this.tmpDir.subVectors(t,s).normalize(),v=this.dropMat.uniforms.uSide.value;if(v.set(0,1,0).cross(g).normalize(),this.dropMat.uniforms.uUp.value.crossVectors(g,v).normalize(),this.dropMat.uniforms.uTip.value.copy(s),this.dropMat.uniforms.uImpact.value.copy(t),this.dropMat.uniforms.uSpread.value=.1*d*(a==="foam"?1.6:1),i){this.impactMesh.visible=!0,this.crownMesh.visible=a!=="foam",this.impactMesh.position.copy(t).addScaledVector(i,.02),this.tmpLook.copy(t).add(i),this.impactMesh.lookAt(this.tmpLook);const y=d*(.95+Math.sin(o*48)*.1);this.impactMesh.scale.set(y,y,1),this.crownMesh.position.copy(t).addScaledVector(i,.01),this.crownMesh.lookAt(this.tmpLook);const S=d*(.9+Math.sin(o*31)*.12);this.crownMesh.scale.set(S,S,S*(a==="turbo"?1.3:1))}else this.impactMesh.visible=!1,this.crownMesh.visible=!1}}class Zs extends Ke{constructor(){super();const e=new b;e.deleteAttribute("uv");const s=new z({side:Ge}),t=new z,i=new Pt(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const a=new x(e,s);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);const o=new x(e,t);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const r=new x(e,t);r.position.set(-5.607,-.754,-.758),r.rotation.set(0,.994,0),r.scale.set(1.97,1.534,3.955),this.add(r);const l=new x(e,t);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const h=new x(e,t);h.position.set(-2.017,.018,6.124),h.rotation.set(0,.333,0),h.scale.set(2.002,4.566,2.064),this.add(h);const c=new x(e,t);c.position.set(2.291,-.756,-2.621),c.rotation.set(0,-.286,0),c.scale.set(1.546,1.552,1.496),this.add(c);const m=new x(e,t);m.position.set(-2.193,-.369,-5.547),m.rotation.set(0,.516,0),m.scale.set(3.875,3.487,2.986),this.add(m);const d=new x(e,ye(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const p=new x(e,ye(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);const g=new x(e,ye(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const v=new x(e,ye(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);const y=new x(e,ye(20));y.position.set(3.235,11.486,-12.541),y.scale.set(2.5,2,.1),this.add(y);const S=new x(e,ye(100));S.position.set(0,20,0),S.scale.set(1,.1,1),this.add(S)}dispose(){const e=new Set;this.traverse(s=>{s.isMesh&&(e.add(s.geometry),e.add(s.material))});for(const s of e)s.dispose()}}function ye(u){const e=new me;return e.color.setScalar(u),e}const vt={water:"#0ea5e9",foam:"#38bdf8",turbo:"#ef4444",polish:"#fbbf24"};function ei(u,e,s,t,i,a){const o=(s-u)*t-e*i,r=e+o*a;return[u+r*a,r]}class ti{constructor(){n(this,"group",new he);n(this,"body",new he);n(this,"tipMat");n(this,"turboRotor",new he);n(this,"foamBottle",new he);n(this,"foamLiquid");n(this,"bufferPad",new he);n(this,"trigger");n(this,"hose");n(this,"pos",new M);n(this,"vel",new M);n(this,"forward",new M);n(this,"right",new M);n(this,"up",new M);n(this,"target",new M);n(this,"tipLocal",new M(0,0,1.03));n(this,"initialised",!1);n(this,"kick",0);n(this,"kickVel",0);n(this,"swapAnim",0);n(this,"lastTool","water");n(this,"wasSpraying",!1);n(this,"triggerPull",0);n(this,"rotorSpeed",0);n(this,"padSpeed",0);n(this,"foamLevel",1);const e=Me("chrome"),s=Me("brass"),t=new z({map:e.map,bumpMap:e.bumpMap,bumpScale:.01,roughnessMap:e.roughnessMap,metalness:.95,roughness:.2}),i=new z({map:s.map,bumpMap:s.bumpMap,bumpScale:.012,roughnessMap:s.roughnessMap,metalness:.92,roughness:.26}),a=new z({color:"#1f2937",roughness:.78,metalness:.1}),o=new z({color:"#d97706",roughness:.45,metalness:.15});this.tipMat=new z({color:vt.water,metalness:.6,roughness:.22});const r=(B,O,L,G=0)=>{const F=new x(B,O);return F.position.set(...L),F.rotation.x=G,this.body.add(F),F},l=Math.PI/2;r(new T(.058,.064,.34,20),a,[0,0,-.02],l),r(new T(.062,.062,.12,20),o,[0,0,.02],l);const h=r(new T(.044,.052,.28,14),a,[0,-.14,-.1]);h.rotation.x=-.34;for(let B=0;B<4;B++){const O=new x(new E(.049,.006,6,18),o);O.rotation.x=l,O.position.y=-.09+B*.05,h.add(O)}this.trigger=r(new b(.026,.1,.032),o,[0,-.09,-.02],.28),r(new E(.06,.008,6,16,Math.PI),a,[0,-.08,-.02]).rotation.set(0,l,Math.PI);const m=new Je([new M(0,-.25,-.15),new M(.08,-.42,-.26),new M(.22,-.62,-.4),new M(.4,-.85,-.5)]);this.hose=r(new Ue(m,18,.026,10,!1),a,[0,0,0]);const d=r(new T(.032,.032,.06,14),i,[0,-.27,-.16]);d.rotation.x=.6,r(new T(.028,.036,.72,18),t,[0,0,.44],l);for(let B=0;B<3;B++)r(new E(.035,.007,6,18),a,[0,0,.16+B*.035]);r(new T(.054,.054,.11,6),i,[0,0,.78],l),r(new T(.044,.052,.1,18),i,[0,0,.88],l),r(new we(.044,.12,18),this.tipMat,[0,0,.98],l);const p=new x(new T(.036,.058,.14,16),new z({color:"#dc2626",metalness:.5,roughness:.28}));p.rotation.x=l,this.turboRotor.add(p,new x(new b(.13,.022,.05),i),new x(new b(.022,.13,.05),i)),this.turboRotor.position.z=.96,this.body.add(this.turboRotor);const g=new x(new T(.078,.092,.24,18),new z({color:"#e0f2fe",roughness:.08,metalness:.05,transparent:!0,opacity:.45}));this.foamLiquid=new x(new T(.07,.084,.22,18),new z({color:"#7dd3fc",roughness:.15,metalness:0,emissive:"#0c4a6e",emissiveIntensity:.25})),this.foamLiquid.geometry.translate(0,.11,0),this.foamLiquid.position.y=-.11;const v=new x(new T(.038,.045,.09,14),i);v.position.y=.15,this.foamBottle.add(this.foamLiquid,g,v),this.foamBottle.position.set(0,-.16,.72),this.body.add(this.foamBottle);const y=new x(new T(.11,.11,.03,24),i);y.rotation.x=l;const S=new x(new T(.145,.135,.065,28),new z({color:"#fef3c7",roughness:.95,metalness:0}));S.rotation.x=l,S.position.z=.045;const P=new x(new E(.12,.018,6,24),S.material);P.position.z=.075,this.bufferPad.add(y,S,P),this.bufferPad.position.z=.99,this.body.add(this.bufferPad),this.group.add(this.body),this.setToolVisibility("water")}setToolVisibility(e){this.turboRotor.visible=e==="turbo",this.foamBottle.visible=e==="foam",this.bufferPad.visible=e==="polish",this.tipMat.color.set(vt[e])}update(e,s,t,i,a,o,r){i!==this.lastTool&&(this.lastTool=i,this.swapAnim=1),this.swapAnim=Math.max(0,this.swapAnim-a*3.2),this.swapAnim<.5&&this.setToolVisibility(i),i==="water"&&r&&this.tipMat.color.set("#f59e0b"),t&&!this.wasSpraying&&(this.kickVel+=i==="turbo"?9:6),this.wasSpraying=t,[this.kick,this.kickVel]=ei(this.kick,this.kickVel,t?.25:0,220,16,a),e.getWorldDirection(this.forward),this.right.crossVectors(this.forward,e.up).normalize(),this.up.crossVectors(this.right,this.forward).normalize();const l=Math.sin(o*2.1)*.008+Math.sin(o*1.3)*.004,h=i==="turbo"?80:48,c=t?Math.sin(o*h)*.006+Math.sin(o*h*1.7)*.003:0,m=Math.sin(this.swapAnim*Math.PI)*.28,d=Math.min(1,Math.max(.56,e.aspect/1.55));this.target.copy(e.position).addScaledVector(this.forward,1.44-this.kick*.22).addScaledVector(this.right,.56*d+c).addScaledVector(this.up,-.39+l-m+Math.abs(c)*.5),this.initialised||(this.pos.copy(this.target),this.initialised=!0),this.vel.addScaledVector(this.target.clone().sub(this.pos).multiplyScalar(320).addScaledVector(this.vel,-30),a),this.pos.addScaledVector(this.vel,a),this.group.position.copy(this.pos),this.group.lookAt(s),this.body.rotation.set(-this.kick*.35,0,Math.sin(this.swapAnim*Math.PI)*.7+c*2),this.group.updateMatrixWorld(!0),this.triggerPull+=((t?1:0)-this.triggerPull)*Math.min(1,a*22),this.trigger.rotation.x=.24+this.triggerPull*.4;const g=i==="turbo"&&t?42:0;this.rotorSpeed+=(g-this.rotorSpeed)*Math.min(1,a*(g>0?4:1.2)),this.turboRotor.rotation.z+=this.rotorSpeed*a;const v=i==="polish"&&t?24:0;return this.padSpeed+=(v-this.padSpeed)*Math.min(1,a*(v>0?5:1.5)),this.bufferPad.rotation.z+=this.padSpeed*a,this.foamLevel=i==="foam"&&t?Math.max(.25,this.foamLevel-a*.12):Math.min(1,this.foamLevel+a*.05),this.foamLiquid.scale.y=this.foamLevel,this.foamLiquid.rotation.z=Math.sin(o*9)*.04*this.triggerPull,this.hose.rotation.z=Math.sin(o*1.6)*.04+this.vel.x*.02,this.tipLocal.clone().applyMatrix4(this.body.matrixWorld)}}function Dt(u,e){const s={uTime:{value:0},uWet:{value:e?0:1},uRain:{value:e?0:.25},uRadius:{value:1}},t=new z({color:u,roughness:.04,metalness:0,transparent:!0,opacity:e?.55:.82,depthWrite:!e,polygonOffset:e,polygonOffsetFactor:-1,envMapIntensity:1.6});return t.customProgramCacheKey=()=>e?"water_puddle_v1":"water_surface_v1",t.onBeforeCompile=i=>{Object.assign(i.uniforms,s),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vWaterXY;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWaterXY = position.xy;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
        varying vec2 vWaterXY;
        uniform float uTime;
        uniform float uWet;
        uniform float uRain;
        uniform float uRadius;
        float wHash(vec2 p) {
          vec3 p3 = fract(vec3(p.xyx) * 0.1031);
          p3 += dot(p3, p3.yzx + 33.33);
          return fract((p3.x + p3.y) * p3.z);
        }
        float wNoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(mix(wHash(i), wHash(i + vec2(1.0, 0.0)), u.x), mix(wHash(i + vec2(0.0, 1.0)), wHash(i + vec2(1.0, 1.0)), u.x), u.y);
        }
        float wRipples(vec2 p) {
          float h = 0.0;
          for (int k = 0; k < 6; k++) {
            float fk = float(k);
            float clock = uTime * (0.9 + fk * 0.13) + fk * 0.37;
            float cell = floor(clock);
            float age = fract(clock);
            vec2 c = (vec2(wHash(vec2(cell, fk)), wHash(vec2(fk, cell + 4.1))) * 2.0 - 1.0) * uRadius * 0.85;
            float r = length(p - c);
            float front = age * 0.55 * uRadius;
            h += sin((r - front) * 70.0 / uRadius) * exp(-abs(r - front) * 22.0 / uRadius) * (1.0 - age);
          }
          return h;
        }`).replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
        float wPatch = wNoise(vWaterXY * 2.2 / uRadius + 3.0) * 0.6 + wNoise(vWaterXY * 5.0 / uRadius) * 0.4;
        float wCover = ${e?"smoothstep(1.0 - uWet * 0.95, 1.05 - uWet * 0.9, wPatch + 0.15)":"1.0"};
        diffuseColor.a *= wCover;
        if (diffuseColor.a < 0.004) discard;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        float wH = (wRipples(vWaterXY) * uRain * 0.015 + (wNoise(vWaterXY * 9.0 / uRadius + uTime * 0.3) - 0.5) * 0.004) * uRadius;
        vec3 wDx = dFdx(vViewPosition);
        vec3 wDy = dFdy(vViewPosition);
        vec3 wGrad = cross(wDy, normal) * dFdx(wH) + cross(normal, wDx) * dFdy(wH);
        float wDet = 1.0 / max(1e-5, abs(dot(wDx, cross(wDy, normal))));
        normal = normalize(normal - wGrad * wDet);`)},{material:t,uniforms:s}}function Et(u,e=!1){const s=u[0].index!==null,t=new Set(Object.keys(u[0].attributes)),i=new Set(Object.keys(u[0].morphAttributes)),a={},o={},r=u[0].morphTargetsRelative,l=new Se;let h=0;for(let c=0;c<u.length;++c){const m=u[c];let d=0;if(s!==(m.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in m.attributes){if(!t.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(m.attributes[p]),d++}if(d!==t.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(r!==m.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in m.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(m.morphAttributes[p])}if(e){let p;if(s)p=m.index.count;else if(m.attributes.position!==void 0)p=m.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,p,c),h+=p}}if(s){let c=0;const m=[];for(let d=0;d<u.length;++d){const p=u[d].index;for(let g=0;g<p.count;++g)m.push(p.getX(g)+c);c+=u[d].attributes.position.count}l.setIndex(m)}for(const c in a){const m=wt(a[c]);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,m)}for(const c in o){const m=o[c][0].length;if(m===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<m;++d){const p=[];for(let v=0;v<o[c].length;++v)p.push(o[c][v][d]);const g=wt(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(g)}}return l}function wt(u){let e,s,t,i=-1,a=0;for(let h=0;h<u.length;++h){const c=u[h];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(s===void 0&&(s=c.itemSize),s!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(t===void 0&&(t=c.normalized),t!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=c.gpuType),i!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=c.count*s}const o=new e(a),r=new ae(o,s,t);let l=0;for(let h=0;h<u.length;++h){const c=u[h];if(c.isInterleavedBufferAttribute){const m=l/s;for(let d=0,p=c.count;d<p;d++)for(let g=0;g<s;g++){const v=c.getComponent(d,g);r.setComponent(d+m,g,v)}}else o.set(c.array,l);l+=c.count*s}return i!==void 0&&(r.gpuType=i),r}const We="",tt=`
  float aHash(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }
  float aNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(aHash(i), aHash(i + vec2(1.0, 0.0)), u.x), mix(aHash(i + vec2(0.0, 1.0)), aHash(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  float aFbm(vec2 p) {
    float s = 0.0;
    float a = 0.5;
    for (int i = 0; i < 5; i++) { s += aNoise(p) * a; p *= 2.03; a *= 0.5; }
    return s;
  }
`,st=`
  varying vec3 vWorld;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorld = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;function si(u){return new ee({uniforms:{uTime:{value:0},uDusk:{value:0},uCenter:{value:u.clone()}},vertexShader:st,fragmentShader:`
      uniform float uTime;
      uniform float uDusk;
      uniform vec3 uCenter;
      varying vec3 vWorld;
      ${tt}
      void main() {
        vec2 p = vWorld.xy - uCenter.xy;           // window-local, ~[-0.83,0.83] x [-1.1,1.6]
        float h = clamp((p.y + 1.1) / 2.7, 0.0, 1.0);

        vec3 dayTop = vec3(0.32, 0.56, 0.86);
        vec3 dayHor = vec3(1.55, 1.38, 1.1);
        vec3 nightTop = vec3(0.01, 0.02, 0.06);
        vec3 nightHor = vec3(0.32, 0.17, 0.12);
        vec3 sky = mix(mix(dayHor, dayTop, smoothstep(0.15, 0.95, h)), mix(nightHor, nightTop, smoothstep(0.05, 0.7, h)), uDusk);

        // Sun glow from the upper right
        float sun = exp(-length(p - vec2(0.6, 1.05)) * 2.6);
        sky += vec3(1.6, 1.3, 0.85) * sun * (1.0 - uDusk);

        // Stars at dusk
        float star = step(0.995, aHash(floor(p * 90.0))) * smoothstep(0.35, 0.8, h);
        sky += vec3(star) * uDusk * (0.6 + 0.4 * sin(uTime * 3.0 + p.x * 50.0));

        // Drifting clouds
        vec2 cp = p * vec2(1.3, 2.6) + vec2(uTime * 0.025, 0.0);
        float cl = smoothstep(0.48, 0.78, aFbm(cp + aFbm(cp * 0.7) * 0.6)) * smoothstep(0.25, 0.6, h);
        vec3 cloudCol = mix(vec3(1.45, 1.38, 1.3), vec3(0.18, 0.16, 0.2), uDusk);
        sky = mix(sky, cloudCol, cl * 0.85);

        // Distant hazy hills
        float hill = -0.62 + aFbm(vec2(p.x * 1.6 + 3.0, 0.5)) * 0.32;
        float hillMask = smoothstep(hill + 0.01, hill - 0.01, p.y);
        vec3 hillCol = mix(vec3(0.55, 0.62, 0.5), vec3(0.03, 0.04, 0.06), uDusk);
        sky = mix(sky, hillCol, hillMask);

        // Nearby foliage swaying in the breeze (lower-left corner)
        float sway = sin(uTime * 1.3 + p.y * 2.0) * 0.03 + sin(uTime * 2.7 + p.x * 4.0) * 0.012;
        vec2 lp = p + vec2(sway, 0.0);
        float leaves = aFbm(lp * 5.5 + 11.0);
        float region = smoothstep(0.2, -0.55, lp.x + lp.y * 0.55 + 0.25);
        float foliage = smoothstep(0.42, 0.5, leaves * region + region * 0.25);
        vec3 leafCol = mix(vec3(0.12, 0.26, 0.08), vec3(0.32, 0.5, 0.16), smoothstep(0.5, 0.75, leaves));
        leafCol = mix(leafCol, vec3(0.01, 0.015, 0.01), uDusk);
        sky = mix(sky, leafCol, foliage);

        gl_FragColor = vec4(sky, 1.0);
        ${We}
      }
    `})}function ii(){return new ee({transparent:!0,depthWrite:!1,blending:Oe,side:pe,uniforms:{uColor:{value:new N("#ffe2b0")},uOpacity:{value:.13},uTime:{value:0},uSeed:{value:0}},vertexShader:st,fragmentShader:`
      uniform vec3 uColor;
      uniform float uOpacity;
      uniform float uTime;
      uniform float uSeed;
      varying vec2 vUv;
      ${tt}
      void main() {
        float edge = pow(max(0.0, sin(clamp(vUv.x, 0.0, 1.0) * 3.14159265)), 1.8);
        float fade = smoothstep(0.0, 0.28, vUv.y) * smoothstep(1.0, 0.22, vUv.y);
        float shimmer = 0.65 + 0.35 * aNoise(vec2(vUv.x * 5.0 + uSeed, vUv.y * 1.5 - uTime * 0.08));
        float streak = 0.75 + 0.25 * aNoise(vec2(vUv.x * 18.0 + uSeed * 3.0, uTime * 0.05));
        vec2 sp = vec2(vUv.x * 60.0, vUv.y * 140.0 + uTime * 1.3);
        float speck = step(0.985, aHash(floor(sp))) * smoothstep(0.5, 0.0, length(fract(sp) - 0.5));
        float a = clamp(edge * fade * shimmer * streak * uOpacity + speck * edge * fade * 0.45, 0.0, 1.0);
        if (a < 0.002) discard;
        gl_FragColor = vec4(uColor, a);
        ${We}
      }
    `})}function ai(){return new ee({transparent:!0,depthWrite:!1,blending:Oe,polygonOffset:!0,polygonOffsetFactor:-2,uniforms:{uColor:{value:new N("#ffcf8a")},uOpacity:{value:.22},uTime:{value:0}},vertexShader:st,fragmentShader:`
      uniform vec3 uColor;
      uniform float uOpacity;
      uniform float uTime;
      varying vec2 vUv;
      ${tt}
      void main() {
        // Window silhouette in patch space: rect 2x3 panes + arched top
        vec2 p = vUv * vec2(1.0, 1.6);
        float soft = 0.03;
        float rect = smoothstep(0.0, soft, p.x) * smoothstep(1.0, 1.0 - soft, p.x) * smoothstep(0.0, soft, p.y) * smoothstep(1.1, 1.1 - soft, p.y);
        float arch = smoothstep(0.5 + soft, 0.5 - soft, length(p - vec2(0.5, 1.1))) * step(1.1, p.y);
        float shape = max(rect, arch);
        float mv = smoothstep(0.02, 0.045, abs(p.x - 0.5));
        float mh = smoothstep(0.02, 0.045, abs(p.y - 0.5)) * smoothstep(0.02, 0.045, abs(p.y - 1.1));
        shape *= mv * mh;
        // Swaying leaf shadows
        vec2 lp = p * 4.0 + vec2(sin(uTime * 1.3) * 0.15, cos(uTime * 1.1) * 0.08);
        float leaves = smoothstep(0.5, 0.62, aFbm(lp + 7.0)) * smoothstep(0.6, 0.0, p.x + p.y * 0.3);
        shape *= 1.0 - leaves * 0.75;
        float flicker = 0.92 + 0.08 * aNoise(vec2(uTime * 0.6, 1.0));
        gl_FragColor = vec4(uColor, shape * uOpacity * flicker);
        ${We}
      }
    `})}function oi(u){const e=new Float32Array(u*3),s=new Float32Array(u);for(let o=0;o<u;o++)e[o*3]=(Math.random()-.5)*7.5,e[o*3+1]=Math.random(),e[o*3+2]=-3.4+Math.random()*4.8,s[o]=Math.random();const t=new Se;t.setAttribute("position",new ae(e,3)),t.setAttribute("aSeed",new ae(s,1));const i=new ee({transparent:!0,depthWrite:!1,blending:Oe,uniforms:{uTime:{value:0},uColor:{value:new N("#fff1c9")},uBeamOrigin:{value:new M(2.4,2.6,-3.8)},uBeamDir:{value:new M(-.45,-.62,.64).normalize()},uOpacity:{value:.75}},vertexShader:`
      attribute float aSeed;
      uniform float uTime;
      uniform vec3 uBeamOrigin;
      uniform vec3 uBeamDir;
      varying float vA;
      void main() {
        float rise = fract(position.y + uTime * (0.012 + aSeed * 0.02));
        vec3 p = vec3(
          position.x + sin(uTime * 0.31 + aSeed * 40.0) * 0.25,
          -0.3 + rise * 3.9,
          position.z + cos(uTime * 0.27 + aSeed * 31.0) * 0.2
        );
        // Motes glow brightly only while drifting through the sunbeam
        vec3 rel = p - uBeamOrigin;
        float along = dot(rel, uBeamDir);
        float dist = length(rel - uBeamDir * along);
        float inBeam = smoothstep(1.1, 0.25, dist);
        float twinkle = 0.55 + 0.45 * sin(uTime * (1.5 + aSeed * 3.0) + aSeed * 20.0);
        vA = (0.15 + inBeam * 0.85) * twinkle * smoothstep(0.0, 0.1, rise) * smoothstep(1.0, 0.85, rise);
        vec4 mv = viewMatrix * vec4(p, 1.0);
        gl_PointSize = (0.022 + aSeed * 0.03) * 520.0 / max(0.5, -mv.z);
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform float uOpacity;
      varying float vA;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        float a = smoothstep(1.0, 0.0, d) * vA * uOpacity;
        if (a < 0.01) discard;
        gl_FragColor = vec4(uColor, a);
        ${We}
      }
    `}),a=new je(t,i);return a.frustumCulled=!1,a}class yt{constructor(){n(this,"buckets",new Map)}add(e,s,t=[0,0,0],i=[0,0,0],a=[1,1,1]){const o=new _e().compose(new M(...t),new Re().setFromEuler(new Ae(...i)),new M(...a)),r=(e.index?e.toNonIndexed():e).applyMatrix4(o);r!==e&&e.dispose();const l=this.buckets.get(s)??[];l.push(r),this.buckets.set(s,l)}flush(e,s){for(const[t,i]of this.buckets){const a=Et(i,!1);for(const r of i)r.dispose();if(!a)continue;const o=new x(a,t);o.castShadow=s,o.receiveShadow=!0,e.add(o)}this.buckets.clear()}}function ve(u,e,s,t){const i=Me(u);return new z({map:i.map,bumpMap:i.bumpMap,bumpScale:e,roughnessMap:i.roughnessMap,roughness:s,metalness:t})}function ni(){const u=document.createElement("canvas");u.width=32,u.height=32;const e=u.getContext("2d");e.fillStyle="#8a6a48",e.fillRect(0,0,32,32),e.fillStyle="#2b1d10",e.beginPath(),e.arc(16,16,4.5,0,Math.PI*2),e.fill();const s=new Ze(u);return s.colorSpace=Tt,s.wrapS=Fe,s.wrapT=Fe,s.repeat.set(22,12),s.anisotropy=4,s}function ri(u,e){u.onBeforeCompile=s=>{s.uniforms.uTime=e,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float swayH = max(0.0, position.y);
        transformed.x += sin(uTime * 1.7 + position.z * 6.0) * 0.035 * swayH * swayH * 4.0;
        transformed.z += sin(uTime * 1.3 + position.x * 5.0) * 0.025 * swayH * swayH * 4.0;`)}}class li{constructor(e){n(this,"windowGlowMat");n(this,"sunbeams",[]);n(this,"lightPatches",[]);n(this,"lampPivot",new he);n(this,"lampBulbMat");n(this,"beamMats",[]);n(this,"patchMat");n(this,"dust");n(this,"bucketWater");n(this,"windTime",{value:0});const s=new yt,t=new yt,i=ve("courtyardPlaster",.03,.95,.02),a=ve("stoneTile",.035,.9,.04),o=ve("oakWood",.026,.7,.04),r=ve("darkIron",.02,.55,.8),l=ve("copper",.01,.32,.9),h=ve("brass",.012,.3,.9),c=ve("chrome",.01,.42,.85),m=new z({color:"#b91c1c",roughness:.45,metalness:.2}),d=new z({color:"#1f5130",roughness:.7,metalness:.05}),p=new z({color:"#b8653d",roughness:.92,metalness:0}),g=new z({color:"#efe3c6",roughness:.95,metalness:0}),v=new z({color:"#d4a85a",roughness:.95,metalness:0}),y=new x(new ne(24,24),a);y.rotation.x=-Math.PI/2,y.position.y=-2.05,y.receiveShadow=!0,e.add(y);const S=new x(new b(18,9,.4),i);S.position.set(0,2,-4.4),S.receiveShadow=!0,e.add(S),t.add(new b(16,1.3,.12),o,[0,-1.2,-4.16]),t.add(new b(16,.16,.22),o,[0,-.5,-4.12]),t.add(new b(16,.1,.16),o,[0,-1.84,-4.1]);for(let w=-7.5;w<=7.5;w+=.75)t.add(new b(.05,1.22,.03),o,[w,-1.2,-4.09]);const P=new M(2.35,1.65,-4.12);this.windowGlowMat=si(P);const B=new x(new ne(1.65,1.85),this.windowGlowMat);B.position.set(P.x,P.y-.15,P.z);const O=new x(new ge(.825,32,0,Math.PI),this.windowGlowMat);O.position.set(P.x,P.y+.775,P.z),e.add(B,O);const L=(w,H,le)=>[P.x+w,P.y+H,P.z+le];t.add(new b(.14,1.95,.18),o,L(-.84,-.15,.04)),t.add(new b(.14,1.95,.18),o,L(.84,-.15,.04)),t.add(new b(2.1,.12,.34),o,L(0,-1.12,.1)),t.add(new b(1.9,.06,.2),o,L(0,-1.2,.06)),t.add(new E(.84,.08,10,32,Math.PI),o,L(0,.78,.04)),t.add(new b(.06,2.65,.1),o,L(0,.24,.05)),t.add(new b(1.65,.06,.1),o,L(0,.76,.05)),t.add(new b(1.65,.06,.1),o,L(0,-.16,.05)),t.add(new b(.05,.14,.05),r,L(.07,.3,.12));for(const w of[-.85,.5])t.add(new b(.1,.05,.05),r,L(-.8,w,.13));const G=new Be([[.001,0],[.13,0],[.15,.04],[.17,.24],[.19,.26],[.19,.3],[.16,.3]].map(([w,H])=>new J(w,H)),20);t.add(G,p,L(-.48,-1.06,.12));const F=new z({color:"#3f7a2a",roughness:.6,metalness:0,side:pe,emissive:"#0d2006",emissiveIntensity:.4});ri(F,this.windTime);const D=[],R=new es;R.moveTo(0,0),R.quadraticCurveTo(.06,.12,0,.32),R.quadraticCurveTo(-.06,.12,0,0);for(let w=0;w<11;w++){const H=new ts(R,4),le=w/11*Math.PI*2,Ne=.25+w%3*.2;H.applyMatrix4(new _e().makeRotationX(-Ne)),H.applyMatrix4(new _e().makeRotationY(le)),H.scale(1,.8+w%4*.12,1),D.push(H)}const _=new x(Et(D,!1),F);_.position.set(...L(-.48,-.78,.12)),_.castShadow=!0,e.add(_);for(let w=0;w<3;w++){const H=ii();H.uniforms.uSeed.value=w*3.7,H.uniforms.uOpacity.value=w===1?.15:.09;const le=new x(new ne(w===1?2.3:1.3,6.4),H);le.position.set(1.25+w*.45,1.35,-1.85+w*.4),le.rotation.set(.22,-.32,.46),e.add(le),this.sunbeams.push(le),this.beamMats.push(H)}this.patchMat=ai();const A=new x(new ne(1.7,2.6),this.patchMat);A.rotation.set(-Math.PI/2,0,.5),A.position.set(.9,-2.04,-1.1);const k=new x(new ne(1.2,1.7),this.patchMat);k.rotation.set(-Math.PI/2,0,.45),k.position.set(-1.9,-.175,.6),e.add(A,k),this.lightPatches.push(A,k),s.add(new b(2.65,.12,.5),o,[-2.45,1.55,-3.92]);for(const w of[-3.35,-1.55])t.add(new b(.09,.34,.06),r,[w,1.32,-4.16]),t.add(new b(.09,.06,.42),r,[w,1.46,-3.98]),t.add(new T(.014,.014,.44,6),r,[w,1.3,-3.98],[.68,0,0]);const C=new z({color:"#8f653b",roughness:.92,metalness:0}),$=[{x:-3.28,r:.145,h:.44,color:"#135d78",opacity:.88},{x:-2.84,r:.125,h:.52,color:"#1b5e36",opacity:.86},{x:-1.96,r:.135,h:.46,color:"#7c3f18",opacity:.88},{x:-1.56,r:.14,h:.34,color:"#b8c4cf",opacity:.92}];for(const w of $){const H=new Ct({color:w.color,roughness:.1,metalness:.04,clearcoat:1,clearcoatRoughness:.06,transparent:!0,opacity:w.opacity,envMapIntensity:2.1}),le=[[.002,0],[w.r*.95,0],[w.r,w.h*.06],[w.r*.98,w.h*.62],[w.r*.84,w.h*.76],[w.r*.42,w.h*.86],[w.r*.4,w.h*1.02],[w.r*.48,w.h*1.06],[w.r*.44,w.h*1.12]],Ne=new Be(le.map(([Bt,Lt])=>new J(Bt,Lt)),24);s.add(Ne,H,[w.x,1.61,-3.9]),s.add(new T(w.r*1.005,w.r*1.005,w.h*.34,24),g,[w.x,1.61+w.h*.36,-3.9]),s.add(new T(w.r*.33,w.r*.3,.075,14),C,[w.x,1.61+w.h*1.13,-3.9])}const I=document.createElement("canvas");I.width=64,I.height=64;const W=I.getContext("2d"),q=W.createRadialGradient(32,32,6,32,32,32);q.addColorStop(0,"rgba(18, 12, 6, 0.45)"),q.addColorStop(1,"rgba(18, 12, 6, 0.0)"),W.fillStyle=q,W.fillRect(0,0,64,64);const V=new me({map:new Ze(I),transparent:!0,depthWrite:!1}),te=new x(new ne(3.1,1.8),V);te.position.set(-2.45,.5,-4.19);const se=new x(new ne(3.2,.7),V);se.position.set(-2.45,1.38,-4.19);const j=new x(new ne(2.6,.6),V);j.position.set(2.35,.44,-4.19),e.add(te,se,j),s.add(new T(.15,.17,.26,18),h,[-2.42,1.74,-3.9]),s.add(new we(.15,.1,18),h,[-2.42,1.92,-3.9]),s.add(new T(.012,.025,.42,8),h,[-2.28,2,-3.9],[0,0,-1]);const Y=new z({map:ni(),roughness:.85,metalness:0}),Q=new x(new b(2.4,1.15,.04),Y);Q.position.set(-2.45,.55,-4.17),Q.receiveShadow=!0,e.add(Q),t.add(new b(2.5,.06,.06),o,[-2.45,1.14,-4.15]),t.add(new b(2.5,.06,.06),o,[-2.45,-.04,-4.15]),t.add(new b(.05,.5,.02),c,[-3.3,.55,-4.12],[0,0,.12]),t.add(new E(.06,.022,6,14,Math.PI*1.6),c,[-3.27,.82,-4.12],[0,0,.6]);for(const[w,H]of[[-2.85,-.08],[-2.55,.06]])t.add(new b(.1,.36,.05),o,[w,.5,-4.11],[0,0,H]),t.add(new b(.12,.2,.08),v,[w,.25,-4.1],[0,0,H]);for(let w=0;w<4;w++)t.add(new E(.24,.025,8,28),d,[-1.9+w*.015,.52-w*.02,-4.1+w*.012]);t.add(new T(.03,.03,.1,8),r,[-1.9,.78,-4.1],[Math.PI/2,0,0]),t.add(new T(.06,.07,.26,14),new z({color:"#f59e0b",roughness:.35}),[-1.5,.45,-4.08]),t.add(new b(.06,.08,.1),r,[-1.5,.62,-4.08]);const ie=(w,H,le)=>t.add(new T(.045,.045,w,12),l,H,le);ie(9,[.2,3.05,-4.1],[0,0,Math.PI/2]),ie(3.2,[3.75,1.45,-4.1],[0,0,0]);for(const w of[-3.6,-1.2,1.2])t.add(new b(.08,.14,.12),r,[w,3.05,-4.16]);t.add(new re(.07,12,8),l,[3.75,3.05,-4.1]),t.add(new T(.07,.07,.16,12),h,[3.75,.95,-4.05]),t.add(new E(.15,.022,8,24),m,[3.75,.95,-3.92]);for(let w=0;w<4;w++)t.add(new b(.28,.018,.018),m,[3.75,.95,-3.92],[0,0,w*Math.PI/4]);t.add(new T(.13,.13,.06,20),h,[3.75,2.2,-4.04],[Math.PI/2,0,0]),t.add(new ge(.105,20),g,[3.75,2.2,-4]),s.add(new T(.54,.48,1.38,24),o,[-3.35,-1.35,-2.85]);for(const w of[-1.72,-1.35,-.96])s.add(new E(.52,.026,8,28),r,[-3.35,w,-2.85],[Math.PI/2,0,0]);const K=-2.35,oe=-1.25,He=new Be([[.001,0],[.2,0],[.26,.34],[.275,.35],[.265,.36],[.245,.02]].map(([w,H])=>new J(w,H)),28);s.add(He,c,[K,-.18,oe]),s.add(new E(.27,.008,6,28,Math.PI),c,[K,.17,oe],[0,.4,0]),this.bucketWater=Dt("#2b4a57",!1),this.bucketWater.uniforms.uRadius.value=.25;const Ve=new x(new ge(.255,28),this.bucketWater.material);Ve.rotation.x=-Math.PI/2,Ve.position.set(K,.11,oe),e.add(Ve),s.add(new b(.42,.05,.12),o,[K+.35,-.13,oe+.3],[0,.5,.15]),s.add(new b(.38,.06,.1),v,[K+.35,-.17,oe+.3],[0,.5,.15]),this.lampPivot.position.set(0,5.2,.35);const it=new x(new T(.012,.012,1.3,6),r);it.position.y=-.65;const De=new x(new we(.42,.32,28,1,!0),h);De.material=h.clone(),De.material.side=pe,De.position.y=-1.36,this.lampBulbMat=new z({color:"#fff4d6",emissive:"#ffcf7a",emissiveIntensity:2.2});const at=new x(new re(.1,16,12),this.lampBulbMat);at.position.y=-1.48,this.lampPivot.add(it,De,at),e.add(this.lampPivot),s.flush(e,!0),t.flush(e,!1),this.dust=oi(110),e.add(this.dust)}setDusk(e){this.windowGlowMat.uniforms.uDusk.value=e?1:0;for(const s of this.sunbeams)s.visible=!e;for(const s of this.lightPatches)s.visible=!e;this.dust.material.uniforms.uOpacity.value=e?.3:.75,this.lampBulbMat.emissiveIntensity=e?4.5:1.6}update(e){this.windTime.value=e,this.windowGlowMat.uniforms.uTime.value=e;for(const s of this.beamMats)s.uniforms.uTime.value=e;this.patchMat.uniforms.uTime.value=e,this.dust.material.uniforms.uTime.value=e,this.bucketWater.uniforms.uTime.value=e,this.lampPivot.rotation.z=Math.sin(e*.9)*.035,this.lampPivot.rotation.x=Math.sin(e*.7+1.3)*.025}}const ue={light:{skyTop:"#7cb1d4",skyMid:"#f2e6cf",skyBottom:"#cba979",fog:"#e6d3b2",fogDensity:.009,sun:2.55,sunColor:"#ffe2ad",hemi:.36,lamp:1.35,env:.68,exposure:.98},dusk:{skyTop:"#0d1626",skyMid:"#1d2d46",skyBottom:"#151210",fog:"#161f2e",fogDensity:.028,sun:.62,sunColor:"#ffba7c",hemi:.18,lamp:7.5,env:.36,exposure:1.04}};function ci(){const u=document.createElement("canvas");u.width=128,u.height=128;const e=u.getContext("2d"),s=e.createRadialGradient(64,64,8,64,64,62);s.addColorStop(0,"rgba(10, 7, 4, 0.78)"),s.addColorStop(.52,"rgba(10, 7, 4, 0.36)"),s.addColorStop(1,"rgba(10, 7, 4, 0.0)"),e.fillStyle=s,e.fillRect(0,0,128,128);const t=new Ze(u);return t.needsUpdate=!0,t}const hi=.35,ui=.06;class di{constructor(e){n(this,"scene");n(this,"turntableGroup");n(this,"nozzleGroup");n(this,"decor");n(this,"nozzle");n(this,"puddle");n(this,"relicShadow");n(this,"relicShadowMat");n(this,"gaugeNeedle");n(this,"needleAngle",1.15);n(this,"needleVel",0);n(this,"sunLight");n(this,"heroSpot");n(this,"hemiLight");n(this,"rimLight");n(this,"lampLight");n(this,"skyMat");n(this,"renderer");this.renderer=e,this.scene=new Ke,this.scene.fog=new ct(ue.light.fog,ue.light.fogDensity);const s=new ss(e);this.scene.environment=s.fromScene(new Zs,.035).texture,this.scene.environmentIntensity=ue.light.env,s.dispose(),this.skyMat=new ee({side:Ge,depthWrite:!1,uniforms:{uTopColor:{value:new N(ue.light.skyTop)},uMidColor:{value:new N(ue.light.skyMid)},uBottomColor:{value:new N(ue.light.skyBottom)}},vertexShader:`
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform vec3 uTopColor;
        uniform vec3 uMidColor;
        uniform vec3 uBottomColor;
        varying vec3 vWorldPos;
        void main() {
          float h = normalize(vWorldPos).y;
          vec3 col = h > 0.0
            ? mix(uMidColor, uTopColor, smoothstep(0.0, 0.62, h))
            : mix(uMidColor, uBottomColor, smoothstep(0.0, -0.45, h));
          gl_FragColor = vec4(col, 1.0);
        }
      `}),this.scene.add(new x(new re(28,24,16),this.skyMat)),this.hemiLight=new is("#fff0d6","#6b4f35",ue.light.hemi),this.scene.add(this.hemiLight),this.sunLight=new ht(ue.light.sunColor,ue.light.sun),this.sunLight.position.set(4.8,7.6,4.6),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(2048,2048),this.sunLight.shadow.camera.near=1,this.sunLight.shadow.camera.far=22;const t=3.4;this.sunLight.shadow.camera.left=-t,this.sunLight.shadow.camera.right=t,this.sunLight.shadow.camera.top=t,this.sunLight.shadow.camera.bottom=-t,this.sunLight.shadow.bias=-4e-4,this.sunLight.shadow.normalBias=.02,this.sunLight.shadow.radius=3,this.scene.add(this.sunLight),this.rimLight=new ht("#bfe3ff",.7),this.rimLight.position.set(-4.6,3.6,-4.4),this.scene.add(this.rimLight),this.lampLight=new Pt("#ffca7a",ue.light.lamp,0,2),this.lampLight.position.set(0,3.72,.35),this.scene.add(this.lampLight),this.heroSpot=new as("#fff0cf",14,12,Math.PI*.24,.65,1.5),this.heroSpot.position.set(-1.6,4.6,2.8),this.heroSpot.target.position.set(0,.9,0),this.scene.add(this.heroSpot,this.heroSpot.target),this.decor=new li(this.scene);const{turntableGroup:i,gaugeNeedle:a}=this.buildWorkbench();this.turntableGroup=i,this.gaugeNeedle=a;const o=ci();this.relicShadowMat=new me({map:o,transparent:!0,opacity:.78,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),this.relicShadow=new x(new ne(2,2),this.relicShadowMat),this.relicShadow.rotation.x=-Math.PI/2,this.relicShadow.position.y=.002,this.turntableGroup.add(this.relicShadow),this.puddle=Dt("#22323c",!0),this.puddle.uniforms.uRadius.value=1.44;const r=new x(new ge(1.44,64),this.puddle.material);r.rotation.x=-Math.PI/2,r.position.y=.004,r.renderOrder=1,this.turntableGroup.add(r);const l=(h,c,m,d,p=.62)=>{const g=new x(new ne(m,d),new me({map:o,transparent:!0,opacity:p,depthWrite:!1}));g.rotation.x=-Math.PI/2,g.position.set(h,-.176,c),this.scene.add(g)};l(2.45,-1.15,.92,.78,.68),l(-2.22,1.25,.68,.62,.58),l(-2.35,-1.25,.88,.88,.62),l(-1.98,-.95,.62,.36,.45),this.nozzle=new ti,this.nozzleGroup=this.nozzle.group,this.scene.add(this.nozzleGroup)}buildWorkbench(){const e=R=>Me(R),s=e("benchOak"),t=new z({map:s.map,bumpMap:s.bumpMap,bumpScale:.04,roughnessMap:s.roughnessMap,roughness:.72,metalness:.03}),i=e("darkIron"),a=new z({map:i.map,bumpMap:i.bumpMap,bumpScale:.022,roughnessMap:i.roughnessMap,roughness:.55,metalness:.8}),o=e("brass"),r=new z({map:o.map,bumpMap:o.bumpMap,bumpScale:.014,roughnessMap:o.roughnessMap,roughness:.3,metalness:.9}),l=e("turntableSteel"),h=new z({map:l.map,bumpMap:l.bumpMap,bumpScale:.03,roughnessMap:l.roughnessMap,roughness:.42,metalness:.75}),c=(R,_,A,k,C,$=!1)=>{const I=new x(R,_);return I.position.set(A,k,C),I.castShadow=$,I.receiveShadow=!0,this.scene.add(I),I};c(new b(6.4,.34,4),t,0,-.35,0,!0),c(new b(6.1,.3,.08),t,0,-.66,1.88),c(new b(6.46,.14,.09),a,0,-.35,2.02);for(let R=0;R<9;R++){const _=c(new T(.03,.03,.03,6),r,-2.9+R*.725,-.35,2.075);_.rotation.x=Math.PI/2}for(const[R,_]of[[-2.75,-1.6],[2.75,-1.6],[-2.75,1.6],[2.75,1.6]])c(new b(.26,1.65,.26),a,R,-1.32,_),c(new b(.32,.06,.32),a,R,-2.02,_);c(new b(5.3,.08,3),t,0,-1.7,0);for(const R of[-1.6,1.6])c(new b(5.3,.1,.08),a,0,-1.45,R);const m=new he;m.position.set(2.45,-.04,-1.15),m.rotation.y=-.52;const d=[[new T(.24,.27,.07,28),a,0,-.11,0],[new b(.38,.22,.28),a,.02,.02,0],[new T(.11,.12,.28,18),a,.18,.02,0,[Math.PI/2,0,0]],[new b(.11,.32,.34),a,-.19,.08,0],[new b(.1,.3,.34),a,-.04,.07,0],[new b(.028,.1,.32),r,-.25,.18,0],[new b(.028,.1,.32),r,-.1,.17,0],[new T(.036,.036,.56,16),h,.05,.01,0,[0,0,Math.PI/2]],[new T(.055,.055,.08,16),r,.31,.01,0,[0,0,Math.PI/2]],[new T(.018,.018,.46,12),r,.34,.01,0,[Math.PI/2,0,0]],[new re(.032,12,10),r,.34,.01,.23],[new re(.032,12,10),r,.34,.01,-.23]];for(const[R,_,A,k,C,$]of d){const I=new x(R,_);I.position.set(A,k,C),$&&I.rotation.set(...$),I.castShadow=!0,I.receiveShadow=!0,m.add(I)}this.scene.add(m),c(new T(1.66,1.76,.16,64),a,0,-.14,0);const p=c(new E(1.66,.045,14,72),r,0,-.06,0);p.rotation.x=Math.PI/2;const g=new he,v=new x(new T(1.5,1.54,.14,64),h);v.position.y=-.07,v.receiveShadow=!0,v.castShadow=!0,g.add(v);for(let R=0;R<12;R++){const _=R*Math.PI*2/12,A=new x(new T(.055,.065,.05,6),r);A.position.set(Math.cos(_)*1.4,-.005,Math.sin(_)*1.4),g.add(A)}this.scene.add(g);const y=new he;y.position.set(-2.22,-.02,1.25),y.rotation.y=.46;const S=-.36,P=new x(new T(.26,.28,.14,32),r);P.rotation.x=Math.PI/2+S,P.castShadow=!0,y.add(P);const B=new he;B.position.set(0,.03,.068),B.rotation.x=S,B.add(new x(new ge(.21,32),new me({color:"#fff9ec"})));const O=new me({color:"#3b2f22"}),L=new me({color:"#dc2626"});for(let R=0;R<=10;R++){const _=-1.15+R/10*2.3,A=new x(new ne(.012,R%5===0?.05:.03),R>=8?L:O);A.position.set(-Math.sin(_)*.17,Math.cos(_)*.17,.002),A.rotation.z=_,B.add(A)}const G=new x(new b(.018,.17,.008),L);G.geometry.translate(0,.06,0),G.position.z=.01,B.add(G);const F=new x(new ge(.025,16),new me({color:"#1f2937"}));F.position.z=.012,B.add(F);const D=new x(new ge(.215,32),new z({color:"#ffffff",transparent:!0,opacity:.12,roughness:.02,metalness:0,envMapIntensity:2}));return D.position.z=.02,B.add(D),y.add(B),this.scene.add(y),{turntableGroup:g,gaugeNeedle:G}}setRelicShadow(e,s){const t=Math.max(.75,e*1.18);this.relicShadow.scale.set(t,t,1),this.relicShadowMat.opacity=s}setTheme(e){const s=ue[e];this.skyMat.uniforms.uTopColor.value.set(s.skyTop),this.skyMat.uniforms.uMidColor.value.set(s.skyMid),this.skyMat.uniforms.uBottomColor.value.set(s.skyBottom),this.scene.fog=new ct(s.fog,s.fogDensity),this.sunLight.intensity=s.sun,this.sunLight.color.set(s.sunColor),this.hemiLight.intensity=s.hemi,this.lampLight.intensity=s.lamp,this.heroSpot.intensity=e==="dusk"?24:12.5,this.scene.environmentIntensity=s.env,this.renderer.toneMappingExposure=s.exposure,this.decor.setDusk(e==="dusk")}setQuality(e,s){const t=e==="high";this.sunLight.castShadow=t,s.setPixelRatio(Math.min(window.devicePixelRatio||1,t?2:1.35))}updateEnvironment(e,s){this.decor.update(s),this.lampLight.position.x=Math.sin(this.decor.lampPivot.rotation.z)*-1.48,this.lampLight.position.z=.35+Math.sin(this.decor.lampPivot.rotation.x)*1.48;const t=this.puddle.uniforms;t.uTime.value=s,t.uWet.value=Math.max(0,t.uWet.value-e*ui),t.uRain.value=Math.max(0,t.uRain.value-e*1.5)}updateNozzle(e,s,t,i,a,o,r){if(t&&i!=="polish"){const c=this.puddle.uniforms;c.uWet.value=Math.min(1,c.uWet.value+a*hi),c.uRain.value=1}const h=((t?-1.15+(i==="turbo"?.28:0)+(r?.35:0)+Math.sin(o*34)*.06:1.15)-this.needleAngle)*160-this.needleVel*11;return this.needleVel+=h*a,this.needleAngle+=this.needleVel*a,this.gaugeNeedle.rotation.z=this.needleAngle,this.nozzle.update(e,s,t,i,a,o,r)}}class mi{constructor(){n(this,"sdk",null);n(this,"initialized",!1);n(this,"loadingStarted",!1);n(this,"loadingStopped",!1);n(this,"isPlaying",!1);n(this,"isAdActive",!1);n(this,"portalMuted",!1);n(this,"onPauseForAd",null);n(this,"onResumeFromAd",null);n(this,"onPortalMuteChange",null)}bindAudioLifecycle(e,s){this.onPauseForAd=e,this.onResumeFromAd=s}bindPortalMuteHandler(e){this.onPortalMuteChange=e,e(this.portalMuted)}async init(){if(this.initialized)return;const e=window.CrazyGames?.SDK;if(!e){this.initialized=!0;return}try{await e.init(),this.sdk=e,this.syncPortalSettings()}catch{this.sdk=null}finally{this.initialized=!0}}syncPortalSettings(){if(this.sdk?.game)try{const e=!!this.sdk.game.settings?.muteAudio;this.portalMuted=e,this.onPortalMuteChange?.(e),this.sdk.game.addSettingsChangeListener?.(s=>{typeof s?.muteAudio=="boolean"&&(this.portalMuted=s.muteAudio,this.onPortalMuteChange?.(this.portalMuted))})}catch{}}loadingStart(){if(!this.loadingStarted){this.loadingStarted=!0;try{this.sdk?.game?.loadingStart?.()}catch{}}}loadingStop(){if(!this.loadingStopped){this.loadingStopped=!0;try{this.sdk?.game?.loadingStop?.()}catch{}}}gameplayStart(){if(!this.isPlaying){this.isPlaying=!0;try{this.sdk?.game?.gameplayStart()}catch{}}}gameplayStop(){if(this.isPlaying){this.isPlaying=!1;try{this.sdk?.game?.gameplayStop()}catch{}}}happytime(){try{this.sdk?.game?.happytime()}catch{}}get adActive(){return this.isAdActive}requestMidgameAd(){return new Promise(e=>{if(!this.sdk?.ad||this.isAdActive){e();return}const s=this.isPlaying;this.gameplayStop(),this.isAdActive=!0,this.onPauseForAd?.();let t=!1;const i=()=>{t||(t=!0,this.isAdActive=!1,this.onResumeFromAd?.(),s&&this.gameplayStart(),e())},a=setTimeout(i,8e3);try{this.sdk.ad.requestAd("midgame",{adStarted:()=>{clearTimeout(a)},adFinished:()=>{clearTimeout(a),i()},adError:()=>{clearTimeout(a),i()}})}catch{clearTimeout(a),i()}})}requestRewardedAd(){return new Promise(e=>{if(this.isAdActive){e(!1);return}if(!this.sdk?.ad||this.sdk.environment==="local"){e(!0);return}const s=this.isPlaying;this.gameplayStop(),this.isAdActive=!0,this.onPauseForAd?.();let t=!1;const i=a=>{t||(t=!0,this.isAdActive=!1,this.onResumeFromAd?.(),s&&this.gameplayStart(),e(a))};try{this.sdk.ad.requestAd("rewarded",{adStarted:()=>{},adFinished:()=>i(!0),adError:()=>i(!1)})}catch{i(!1)}})}saveData(e,s){try{this.sdk?.data?.setItem(e,s)}catch{}try{localStorage.setItem(e,s)}catch{}}loadData(e){try{const s=this.sdk?.data?.getItem(e);if(s)return s}catch{}try{return localStorage.getItem(e)}catch{return null}}removeData(e){try{this.sdk?.data?.removeItem(e)}catch{}try{localStorage.removeItem(e)}catch{}}}const X=new mi,$e="grime_and_gleam_3d_v1",Ie=[{id:"nozzleWidth",name:"Wide Fan Nozzle",icon:"📐",description:"Expands spray coverage width so every pass clears more grime.",maxLevel:5,baseCost:85,costMultiplier:1.65},{id:"pumpPressure",name:"Hydraulic Pump",icon:"⚙️",description:"Boosts PSI stripping power for rapid mud and rust blasting.",maxLevel:5,baseCost:110,costMultiplier:1.7},{id:"foamPotency",name:"Active Foam Formula",icon:"◎",description:"Dissolves thick rust, moss, and sea crust significantly faster.",maxLevel:5,baseCost:130,costMultiplier:1.65},{id:"turboUnlock",name:"Turbo Rotary Lance",icon:"🌀",description:"Unlocks Tool #3: spinning high-PSI jet that shreds stubborn rust directly.",maxLevel:1,baseCost:260,costMultiplier:1,isToolUnlock:"turbo"},{id:"polisherUnlock",name:"Mirror Buffer Wheel",icon:"✨",description:"Unlocks Tool #4: buffs clean metal & ceramic for +35% shine auction bonus.",maxLevel:1,baseCost:340,costMultiplier:1,isToolUnlock:"polish"},{id:"contractBonus",name:"Artisan Reputation",icon:"🏆",description:"Attracts wealthier collectors: +20% coin payout per level on all contracts.",maxLevel:5,baseCost:150,costMultiplier:1.75}],fe=[{id:"brass-lantern",index:0,name:"Harbor Brass Lantern",tier:1,tierLabel:"TIER 1 • COURTYARD",subtitle:"Mud & Harbor Soot",flavor:"Recovered from an old lighthouse pier. Its brass frame gleams beneath decades of silt.",basePayout:120,rushTimeSec:75,mudIntensity:.92,rustIntensity:0,rustType:"rust"},{id:"vintage-kettle",index:1,name:"Enamel Hearth Kettle",tier:1,tierLabel:"TIER 1 • COURTYARD",subtitle:"Soot & Light Surface Rust",flavor:"A crimson-enameled copper kettle coated in hearth ash and light oxidation.",basePayout:175,rushTimeSec:85,mudIntensity:.85,rustIntensity:.35,rustType:"rust",recommendedToolHint:"Active Foam (2) melts orange rust fast before rinsing with Water (1)!"},{id:"terracotta-amphora",index:2,name:"Cobalt Garden Amphora",tier:1,tierLabel:"TIER 1 • COURTYARD",subtitle:"Caked Clay & Garden Moss",flavor:"Hand-glazed cobalt and ivory ceramic buried in a courtyard garden for half a century.",basePayout:230,rushTimeSec:95,mudIntensity:.88,rustIntensity:.55,rustType:"moss",recommendedToolHint:"Soak green moss with Active Foam (2), then blast clean with Water Jet!"},{id:"bronze-cannon",index:3,name:"Maritime Bronze Cannon",tier:2,tierLabel:"TIER 2 • SALVAGE",subtitle:"Seabed Silt & Heavy Rust",flavor:"Hauled up from a coastal shoal. Heavy oak carriage and ringed bronze barrel.",basePayout:320,rushTimeSec:115,mudIntensity:.9,rustIntensity:.72,rustType:"rust",recommendedToolHint:"Unlock Turbo Jet (3) in Upgrades or pre-soak with Foam to strip heavy rust!"},{id:"classic-wheel",index:4,name:"Classic Alloy Wheel",tier:2,tierLabel:"TIER 2 • SALVAGE",subtitle:"Road Tar & Brake Rust",flavor:"A vintage spoked rally wheel caked in hardened bitumen and rusted brake dust.",basePayout:390,rushTimeSec:110,mudIntensity:.92,rustIntensity:.78,rustType:"tar"},{id:"iron-anchor",index:5,name:"Harbor Forged Anchor",tier:2,tierLabel:"TIER 2 • SALVAGE",subtitle:"Deep Silt & Barnacle Moss",flavor:"Forged iron shank and timber stock encrusted with stubborn coastal growth.",basePayout:470,rushTimeSec:120,mudIntensity:.88,rustIntensity:.84,rustType:"moss"},{id:"brass-astrolabe",index:6,name:"Grand Brass Astrolabe",tier:3,tierLabel:"TIER 3 • ROYAL MUSEUM",subtitle:"Century Tarnish & Verdigris",flavor:"A precision astronomical instrument of engraved brass rings on a marble stand.",basePayout:620,rushTimeSec:130,mudIntensity:.85,rustIntensity:.88,rustType:"verdigris"},{id:"steam-locomotive",index:7,name:"Brass Steam Locomotive",tier:3,tierLabel:"TIER 3 • ROYAL MUSEUM",subtitle:"Boiler Scale, Coal & Rust",flavor:"A museum-grade scale locomotive model with riveted brass boiler and spoked drive wheels.",basePayout:850,rushTimeSec:150,mudIntensity:.94,rustIntensity:.92,rustType:"rust"}];function bt(){return{version:1,coins:0,totalEarned:0,contractsCompleted:0,currentRelicIndex:0,unlockedTools:{water:!0,foam:!1,turbo:!1,polish:!1},upgrades:{nozzleWidth:0,pumpPressure:0,foamPotency:0,turboUnlock:0,polisherUnlock:0,contractBonus:0},records:{},onboardingDone:!1,settings:{volume:.8,muted:!1,theme:"dusk",quality:"high"}}}class pi{constructor(){n(this,"state");this.state=this.load()}load(){const e=X.loadData($e),s=bt();if(!e)return s;try{const t=JSON.parse(e);return{...s,...t,unlockedTools:{...s.unlockedTools,...t.unlockedTools??{}},upgrades:{...s.upgrades,...t.upgrades??{}},records:{...t.records??{}},settings:{...s.settings,...t.settings??{}}}}catch{return s}}save(){X.saveData($e,JSON.stringify(this.state))}reset(){X.removeData($e),this.state=bt(),this.save()}getUpgradeCost(e){const s=Ie.find(i=>i.id===e),t=this.state.upgrades[e]??0;return Math.round(s.baseCost*Math.pow(s.costMultiplier,t))}canAffordAnyUpgrade(){return Ie.some(e=>(this.state.upgrades[e.id]??0)>=e.maxLevel?!1:this.state.coins>=this.getUpgradeCost(e.id))}buyUpgrade(e){const s=Ie.find(a=>a.id===e);if(!s)return!1;const t=this.state.upgrades[e]??0;if(t>=s.maxLevel)return!1;const i=this.getUpgradeCost(e);return this.state.coins<i?!1:(this.state.coins-=i,this.state.upgrades[e]=t+1,s.isToolUnlock&&(this.state.unlockedTools[s.isToolUnlock]=!0),this.save(),!0)}isRelicUnlocked(e){if(e===0)return!0;const s=fe[e-1];return!!this.state.records[s.id]?.completed}unlockTool(e){this.state.unlockedTools[e]||(this.state.unlockedTools[e]=!0,this.save())}getNozzleRadiusMultiplier(){return 1+(this.state.upgrades.nozzleWidth??0)*.22}getPumpPowerMultiplier(){return 1+(this.state.upgrades.pumpPressure??0)*.28}getFoamPowerMultiplier(){return 1+(this.state.upgrades.foamPotency??0)*.35}getPayoutMultiplier(){return 1+(this.state.upgrades.contractBonus??0)*.2}}const xt=[{elevation:.38,distanceMult:1},{elevation:.94,distanceMult:1.04},{elevation:.14,distanceMult:.92}];class fi{constructor(e){n(this,"canvas");n(this,"renderer");n(this,"camera");n(this,"composer");n(this,"bloomPass");n(this,"fxaaPass");n(this,"finishPass");n(this,"useBloom",!0);n(this,"workshop");n(this,"sprayVFX");n(this,"particles");n(this,"foley",new ys);n(this,"save",new pi);n(this,"currentRelicDef",fe[0]);n(this,"currentRelic",null);n(this,"relicParts",[]);n(this,"relicDropAnim",0);n(this,"relicBaseY",0);n(this,"activeTool","water");n(this,"started",!1);n(this,"paused",!1);n(this,"contractComplete",!1);n(this,"celebrating",!1);n(this,"rushMode",!1);n(this,"rushTimeLeft",0);n(this,"contractElapsed",0);n(this,"surgeTimeLeft",0);n(this,"doubleClaimed",!1);n(this,"lastPayoutTotal",0);n(this,"turntableAngle",Math.PI*.72);n(this,"turntableTargetVel",0);n(this,"autoSpin",!1);n(this,"camPresetIdx",0);n(this,"camDistanceScale",1);n(this,"currentCamPos",new M(0,2.2,4.2));n(this,"currentLookAt",new M(0,.95,0));n(this,"camShake",0);n(this,"pointerNDC",new J(0,0));n(this,"pointerScreen",{x:window.innerWidth*.5,y:window.innerHeight*.5});n(this,"isSpraying",!1);n(this,"isRotatingDrag",!1);n(this,"lastDragX",0);n(this,"activeTouches",new Map);n(this,"lastTwoFingerX",0);n(this,"isTouchInput",!1);n(this,"keysDown",new Set);n(this,"btnRotDir",0);n(this,"raycaster",new os);n(this,"aimWorldPoint",new M(0,.9,0));n(this,"radarTimer",0);n(this,"particleAccum",0);n(this,"dripTimer",0);n(this,"dripPoint",new M);n(this,"dripTmp",new M);n(this,"dripDown",new M(0,-1,0));n(this,"landedDust",!1);n(this,"cleanGlintAccum",0);n(this,"comboCharge",0);n(this,"comboMultiplier",1);n(this,"lastMilestoneStep",0);n(this,"inspectingMasterpiece",!1);n(this,"onboardStep",0);n(this,"hasRotatedOnce",!1);n(this,"rustHintShown",!1);n(this,"clock",new Mt);n(this,"elapsed",0);n(this,"hudSyncAccum",0);n(this,"el",{reticle:document.getElementById("spray-reticle"),floating:document.getElementById("floating-layer"),titleScreen:document.getElementById("title-screen"),hud:document.getElementById("hud"),btnPlay:document.getElementById("btn-play"),btnPlayLabel:document.getElementById("btn-play-label"),coins:document.getElementById("hud-coins"),coinPill:document.querySelector(".coin-pill"),comboPill:document.getElementById("hud-combo-pill"),tierBadge:document.getElementById("hud-tier-badge"),relicName:document.getElementById("hud-relic-name"),rushTimer:document.getElementById("hud-rush-timer"),rushTime:document.getElementById("hud-rush-time"),cleanLabel:document.getElementById("hud-clean-label"),cleanPct:document.getElementById("hud-clean-pct"),progressFill:document.getElementById("hud-progress-fill"),partsDots:document.getElementById("hud-parts-dots"),partsList:document.getElementById("parts-list"),onboardingToast:document.getElementById("onboarding-toast"),onboardingTitle:document.getElementById("onboarding-title"),onboardingDesc:document.getElementById("onboarding-desc"),btnTurboBoost:document.getElementById("btn-turbo-boost"),surgeActivePill:document.getElementById("surge-active-pill"),surgeTimeLeft:document.getElementById("surge-time-left"),shopNotifDot:document.getElementById("shop-notif-dot"),btnRadar:document.getElementById("btn-radar"),btnAutoSpin:document.getElementById("btn-auto-spin"),iconSoundOn:document.getElementById("icon-sound-on"),iconSoundOff:document.getElementById("icon-sound-off"),completeModal:document.getElementById("complete-modal"),completeTitle:document.getElementById("complete-relic-title"),completeStars:document.getElementById("complete-stars"),completeFlavor:document.getElementById("complete-flavor"),payoutBase:document.getElementById("payout-base"),payoutBonus:document.getElementById("payout-bonus"),payoutTotal:document.getElementById("payout-total"),btnDoublePayout:document.getElementById("btn-double-payout"),doublePayoutAmount:document.getElementById("double-payout-amount"),btnNextRelic:document.getElementById("btn-next-relic"),btnInspect360:document.getElementById("btn-inspect-360"),inspectBar:document.getElementById("inspect-bar"),btnExitInspect:document.getElementById("btn-exit-inspect"),btnReplayRush:document.getElementById("btn-replay-rush"),shopModal:document.getElementById("shop-modal"),shopCoins:document.getElementById("shop-coins"),shopGrid:document.getElementById("shop-grid"),contractsModal:document.getElementById("contracts-modal"),contractsGrid:document.getElementById("contracts-grid"),settingsModal:document.getElementById("settings-modal"),settingVolume:document.getElementById("setting-volume"),settingTheme:document.getElementById("setting-theme"),settingQuality:document.getElementById("setting-quality")});n(this,"loop",()=>{requestAnimationFrame(this.loop);const e=Math.min(.05,this.clock.getDelta());if(this.elapsed+=e,this.workshop.updateEnvironment(e,this.elapsed),this.currentRelic&&this.relicDropAnim>0){this.relicDropAnim=Math.max(0,this.relicDropAnim-e*2.1);const A=1-this.relicDropAnim,k=Math.pow(1-A,3)*.95;!this.landedDust&&A>.55&&(this.landedDust=!0,this.particles.spawnDustRing(new M(0,0,0),this.currentRelic.radius*.7),this.foley.playLandingThud(),this.camShake=Math.max(this.camShake,.035));const C=Math.sin(A*Math.PI*2.5)*Math.pow(1-A,2)*.06;this.currentRelic.group.position.y=this.relicBaseY+k,this.currentRelic.group.scale.set(1+C,1-C*1.4,1+C),this.workshop.setRelicShadow(this.currentRelic.radius*(1+k*.25),.22+(1-k)*.56)}else this.currentRelic&&this.currentRelic.group.scale.y!==1&&(this.currentRelic.group.position.y=this.relicBaseY,this.currentRelic.group.scale.set(1,1,1),this.workshop.setRelicShadow(this.currentRelic.radius,.78));let s=this.btnRotDir;(this.keysDown.has("KeyA")||this.keysDown.has("ArrowLeft"))&&(s-=1),(this.keysDown.has("KeyD")||this.keysDown.has("ArrowRight"))&&(s+=1),s!==0&&(this.hasRotatedOnce=!0);const t=this.started?this.celebrating?.85:s!==0?s*2.15:this.autoSpin?.55:0:.28;this.turntableTargetVel+=(t-this.turntableTargetVel)*Math.min(1,e*10),this.turntableAngle+=this.turntableTargetVel*e,this.workshop.turntableGroup.rotation.y=this.turntableAngle,this.camShake>0&&(this.camShake=Math.max(0,this.camShake-e*.22));const i=xt[this.camPresetIdx],a=this.currentRelic?.radius??1.1,o=this.currentRelic?.centerY??.9,r=this.isSpraying&&this.started&&!this.paused?.965:1,l=this.camera.aspect,h=l<.88?Math.min(1.56,.96/Math.max(.45,l)):1,c=window.innerHeight<=520&&l>=1.1?1.08:1,m=(a*2.48+1.1)*i.distanceMult*this.camDistanceScale*r*h*c,d=this.started&&!this.isTouchInput?this.pointerNDC.x*.14:0,p=(Math.random()-.5)*this.camShake,g=(Math.random()-.5)*this.camShake,v=new M(d+p,o+Math.sin(i.elevation)*m+g,Math.cos(i.elevation)*m),y=l<.88?-.02:-.04,S=new M(0,o+y,0);if(this.currentCamPos.lerp(v,Math.min(1,e*6)),this.currentLookAt.lerp(S,Math.min(1,e*6)),this.camera.position.copy(this.currentCamPos),this.camera.lookAt(this.currentLookAt),this.started&&!this.paused&&!this.contractComplete){if(this.contractElapsed+=e,this.rushMode&&this.rushTimeLeft>0){this.rushTimeLeft=Math.max(0,this.rushTimeLeft-e);const A=Math.floor(this.rushTimeLeft/60),k=Math.floor(this.rushTimeLeft%60);this.el.rushTime.textContent=`${String(A).padStart(2,"0")}:${String(k).padStart(2,"0")}`}this.surgeTimeLeft>0&&(this.surgeTimeLeft=Math.max(0,this.surgeTimeLeft-e),this.el.surgeTimeLeft.textContent=`${Math.ceil(this.surgeTimeLeft)}s`,this.surgeTimeLeft<=0&&this.updateBoostVisibility())}this.radarTimer>0&&(this.radarTimer=Math.max(0,this.radarTimer-e),this.radarTimer<=0&&this.el.btnRadar.classList.remove("pulsing"));const P=this.getOverallCleanProgress(),B=this.started&&!this.contractComplete&&P>=.8?.58:0,O=Math.max(Math.min(1,this.radarTimer*.85),B);let L=!1,G=null,F=null;if(this.started&&!this.paused&&!this.contractComplete){this.raycaster.setFromCamera(this.pointerNDC,this.camera);const A=this.relicParts.map(C=>C.mesh),k=this.raycaster.intersectObjects(A,!1);if(k.length>0&&k[0].uv){const C=k[0];this.aimWorldPoint.copy(C.point),F=C.face?C.face.normal.clone().transformDirection(C.object.matrixWorld).normalize():new M(0,1,0);const $=C.object.userData.cleanablePart;if(this.isSpraying&&$){L=!0,this.activeTool!=="polish"&&(this.dripTimer=2.4,this.dripPoint.copy(C.point)),G=$.surfaceType;const I=$.applyTool(C.uv,this.activeTool,e,this.save.getNozzleRadiusMultiplier(),this.save.getPumpPowerMultiplier(),this.save.getFoamPowerMultiplier(),this.surgeTimeLeft>0);if(k.length>1&&k[1].uv&&k[1].distance-C.distance<.55){const q=k[1].object.userData.cleanablePart;q&&!q.cleaned&&q.applyTool(k[1].uv,this.activeTool,e*.55,this.save.getNozzleRadiusMultiplier(),this.save.getPumpPowerMultiplier(),this.save.getFoamPowerMultiplier(),this.surgeTimeLeft>0).justCleaned&&this.onPartJustCleaned(q,k[1].point)}this.particleAccum+=e*(this.activeTool==="turbo"?120:88);const W=Math.floor(this.particleAccum);W>0&&(this.particleAccum-=W,this.activeTool==="foam"?this.particles.spawnBurst(C.point,F,"foam",Math.min(4,W)):this.activeTool==="polish"?I.polishedAmt>.002&&this.particles.spawnBurst(C.point,F,"sparkle",1):(this.particles.spawnBurst(C.point,F,"water",Math.min(4,W)),Math.random()<.55&&this.particles.spawnBurst(C.point,F,"mist",1),I.dirtRemoved>.025&&(this.comboCharge=Math.min(100,this.comboCharge+I.dirtRemoved*1.8),this.particles.spawnBurst(C.point,F,I.rustHit||this.activeTool==="turbo"?"rust":"mud",2),this.cleanGlintAccum+=I.dirtRemoved,this.cleanGlintAccum>18&&(this.cleanGlintAccum=0,this.particles.spawnBurst(C.point,F,"sparkle",1))))),I.rustHit&&!this.rustHintShown&&this.save.state.unlockedTools.foam&&(this.rustHintShown=!0,this.showToast("STUBBORN RUST DETECTED!","Switch to Active Foam (2) to dissolve tough crust, then rinse with Water!")),I.justCleaned&&this.onPartJustCleaned($,C.point)}}else this.raycaster.ray.at(m*.85,this.aimWorldPoint)}else this.aimWorldPoint.set(0,o,0);const D=this.started&&!this.paused&&!this.contractComplete&&this.isSpraying;if(!D&&this.dripTimer>0&&(this.dripTimer-=e,Math.random()<e*8*Math.min(1,this.dripTimer)&&(this.dripTmp.set(this.dripPoint.x+(Math.random()-.5)*.3,this.dripPoint.y-.04-Math.random()*.12,this.dripPoint.z+(Math.random()-.5)*.3),this.particles.spawnBurst(this.dripTmp,this.dripDown,"drip",1),Math.random()<.35&&this.foley.playWaterDrip())),this.started&&!this.paused&&!this.contractComplete){this.comboCharge=Math.max(0,this.comboCharge-e*(D?5.5:14));const A=this.comboCharge>=85?3:this.comboCharge>=60?2.5:this.comboCharge>=36?2:this.comboCharge>=16?1.5:1;A!==this.comboMultiplier&&(this.comboMultiplier=A,A>1?(this.el.comboPill.textContent=`COMBO x${A.toFixed(1)}`,this.el.comboPill.classList.remove("hidden")):this.el.comboPill.classList.add("hidden"));const k=Math.floor(P*10);if(k>this.lastMilestoneStep&&k<10){this.lastMilestoneStep=k;const C=Math.max(4,Math.round(this.currentRelicDef.basePayout*.045*this.comboMultiplier*this.save.getPayoutMultiplier()));this.awardCoins(C),this.foley.playCoinTick(),this.spawnFloatingText(this.aimWorldPoint,this.comboMultiplier>1?`+$${C} (${this.comboMultiplier.toFixed(1)}x!)`:`+$${C}`,!0)}}this.foley.updateSpray(D,this.activeTool,L,G,this.surgeTimeLeft>0);let R=this.relicParts.length>0;for(const A of this.relicParts)A.update(e,this.elapsed,O),A.cleaned||(R=!1);R&&this.started&&!this.contractComplete&&this.onRelicCompleted(),this.workshop.nozzleGroup.visible=this.started&&!this.celebrating;const _=this.workshop.updateNozzle(this.camera,this.aimWorldPoint,D,this.activeTool,e,this.elapsed,this.surgeTimeLeft>0);this.sprayVFX.update(D,_,this.aimWorldPoint,L?F:null,this.activeTool,this.elapsed,this.save.getNozzleRadiusMultiplier(),this.surgeTimeLeft>0),this.particles.update(e),this.hudSyncAccum+=e,this.hudSyncAccum>=.065&&(this.hudSyncAccum=0,this.started&&!this.contractComplete&&(this.syncHudProgress(!1),this.updateOnboardingBanner())),this.composer.render()});this.canvas=e,this.renderer=new ns({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=rs,this.renderer.toneMapping=St,this.renderer.toneMappingExposure=.95,this.camera=new ls(44,window.innerWidth/window.innerHeight,.1,60),this.camera.position.copy(this.currentCamPos),Rs(this.renderer),this.workshop=new di(this.renderer),this.sprayVFX=new Js,this.particles=new Ts,this.workshop.scene.add(this.sprayVFX.group),this.workshop.scene.add(this.particles.points);const s=Math.min(window.devicePixelRatio||1,2);this.renderer.setPixelRatio(s);const t=new be(Math.max(1,Math.floor(window.innerWidth*s)),Math.max(1,Math.floor(window.innerHeight*s)),{type:Pe,samples:4});this.composer=new ms(this.renderer,t),this.composer.setPixelRatio(s),this.composer.setSize(window.innerWidth,window.innerHeight),this.composer.addPass(new gs(this.workshop.scene,this.camera)),this.bloomPass=new xe(new J(window.innerWidth,window.innerHeight),.28,.35,1.2),this.composer.addPass(this.bloomPass),this.composer.addPass(new fs),this.finishPass=new Ye({uniforms:{tDiffuse:{value:null},uVignette:{value:.24}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform sampler2D tDiffuse;
        uniform float uVignette;
        varying vec2 vUv;
        void main() {
          vec4 tex = texture2D(tDiffuse, vUv);
          vec2 d = (vUv - 0.5) * vec2(1.18, 1.05);
          float vig = 1.0 - smoothstep(0.32, 0.92, dot(d, d)) * uVignette;
          // Gentle S-curve micro-contrast so brass & dark mud pop richly
          vec3 col = tex.rgb * vig;
          col = mix(col, col * col * (3.0 - 2.0 * col), 0.14);
          gl_FragColor = vec4(col, tex.a);
        }
      `}),this.composer.addPass(this.finishPass),this.fxaaPass=new Ye(ws),this.fxaaPass.uniforms.resolution.value.set(1/Math.max(1,window.innerWidth*s),1/Math.max(1,window.innerHeight*s)),this.composer.addPass(this.fxaaPass),X.bindAudioLifecycle(()=>{this.foley.setAdMuted(!0),this.isSpraying=!1},()=>{this.foley.setAdMuted(!1)}),X.bindPortalMuteHandler(i=>{this.foley.setPortalMuted(i)}),this.applySavedSettings(),this.loadRelic(this.save.state.currentRelicIndex,!1),this.bindEvents(),(this.save.state.contractsCompleted>0||this.save.state.coins>0)&&(this.el.btnPlayLabel.textContent="CONTINUE WORKSHOP"),this.clock.start(),this.loop()}showTitle(){this.el.titleScreen.classList.remove("hidden")}applySavedSettings(){const e=this.save.state.settings;this.foley.setVolume(e.volume),this.foley.setUserMuted(e.muted),this.workshop.setTheme(e.theme),this.workshop.setQuality(e.quality,this.renderer),this.useBloom=e.quality==="high",this.bloomPass.enabled=this.useBloom;const s=Math.min(window.devicePixelRatio||1,this.useBloom?2:1.35);this.composer.setPixelRatio(s),this.composer.setSize(window.innerWidth,window.innerHeight),this.fxaaPass.uniforms.resolution.value.set(1/Math.max(1,window.innerWidth*s),1/Math.max(1,window.innerHeight*s)),document.body.classList.toggle("theme-dusk",e.theme==="dusk"),this.el.settingVolume.value=String(Math.round(e.volume*100)),this.el.settingTheme.value=e.theme,this.el.settingQuality.value=e.quality,this.syncMuteIcons()}syncMuteIcons(){const e=this.save.state.settings.muted;this.el.iconSoundOn.classList.toggle("hidden",e),this.el.iconSoundOff.classList.toggle("hidden",!e)}loadRelic(e,s){const t=Math.max(0,Math.min(fe.length-1,e)),i=fe[t];if(this.currentRelicDef=i,this.save.state.currentRelicIndex=t,t>=1&&!this.save.state.unlockedTools.foam&&this.save.unlockTool("foam"),this.currentRelic){this.workshop.turntableGroup.remove(this.currentRelic.group);for(const o of this.currentRelic.parts)o.dispose();this.currentRelic=null}const a=Ns(i);this.currentRelic=a,this.relicParts=a.parts,this.relicBaseY=a.group.position.y,this.relicDropAnim=1,this.landedDust=!1,this.workshop.turntableGroup.add(a.group),this.workshop.setRelicShadow(a.radius,.25),this.turntableAngle=Math.PI*.72,this.workshop.turntableGroup.rotation.y=this.turntableAngle,this.contractComplete=!1,this.celebrating=!1,this.contractElapsed=0,this.rushMode=s,this.rushTimeLeft=i.rushTimeSec,this.radarTimer=0,this.rustHintShown=!1,this.isSpraying=!1,this.comboCharge=0,this.comboMultiplier=1,this.lastMilestoneStep=0,this.inspectingMasterpiece=!1,this.el.inspectBar.classList.add("hidden"),this.el.comboPill.classList.add("hidden"),this.save.state.unlockedTools[this.activeTool]||this.selectTool("water",!1),this.el.tierBadge.textContent=`TIER ${i.tier}`,this.el.relicName.textContent=s?`${i.name} (RUSH)`:i.name,this.el.cleanLabel.textContent=window.innerWidth<=860?i.name.toUpperCase():"RESTORATION",this.el.rushTimer.classList.toggle("hidden",!s),this.el.partsDots.innerHTML=this.relicParts.map(o=>`<span class="part-dot" data-part="${o.id}"></span>`).join(""),this.el.partsList.innerHTML=this.relicParts.map(o=>`
      <div class="part-row" data-part-row="${o.id}">
        <div class="part-row-head">
          <span>${o.name}</span>
          <span class="part-row-pct">0%</span>
        </div>
        <div class="part-mini-bar">
          <div class="part-mini-fill" style="width: 0%"></div>
        </div>
      </div>`).join(""),this.updateBoostVisibility(),this.syncToolDock(),this.syncHudProgress(!0),this.updateOnboardingBanner(),this.save.save()}startWorkshop(){this.started||(this.foley.unlock(),this.foley.playClick(),this.started=!0,this.el.titleScreen.classList.add("hidden"),this.el.hud.classList.remove("hidden"),this.isTouchInput||this.el.reticle.classList.remove("hidden"),X.gameplayStart(),this.updateOnboardingBanner())}selectTool(e,s=!0){if(!this.save.state.unlockedTools[e]){this.openShop();return}this.activeTool=e,this.el.reticle.setAttribute("data-tool",e),this.syncToolDock(),s&&this.foley.playClick()}syncToolDock(){document.querySelectorAll(".tool-btn").forEach(s=>{const t=s.dataset.tool,i=this.save.state.unlockedTools[t];s.classList.toggle("active",t===this.activeTool),s.classList.toggle("locked",!i);const a=s.querySelector(".tool-lock");a&&a.classList.toggle("hidden",i)})}updateBoostVisibility(){const e=this.started&&!this.contractComplete&&this.surgeTimeLeft<=0&&(this.currentRelicDef.rustIntensity>0||this.rushMode);this.el.btnTurboBoost.classList.toggle("hidden",!e),this.el.surgeActivePill.classList.toggle("hidden",this.surgeTimeLeft<=0)}updateOnboardingBanner(){if(!this.started||this.contractComplete){this.el.onboardingToast.classList.add("hidden");return}const e=this.getOverallCleanProgress();if(!this.save.state.onboardingDone&&this.currentRelicDef.index===0){if(e<.08){this.onboardStep=1,this.showToast("HOLD & DRAG TO WASH","Blast mud off the Harbor Brass Lantern to reveal gleaming brass underneath.");return}if(!this.hasRotatedOnce&&e<.72){this.onboardStep=2,this.showToast("ROTATE THE TURNTABLE","Right-drag, press A / D, or tap ◀ ▶ below to wash the back side.");return}if(e>=.8&&e<.99&&this.radarTimer<=0){this.onboardStep=3,this.showToast("PRESS Q FOR DIRT RADAR","Highlight any hidden specks glowing in gold so you finish effortlessly!");return}}if(this.currentRelicDef.recommendedToolHint&&!this.rustHintShown&&e<.16){this.showToast("WORKSHOP TIP",this.currentRelicDef.recommendedToolHint);return}this.el.onboardingToast.classList.add("hidden")}showToast(e,s){this.el.onboardingTitle.textContent=e,this.el.onboardingDesc.textContent=s,this.el.onboardingToast.classList.remove("hidden")}getOverallCleanProgress(){if(this.relicParts.length===0)return 0;let e=0;for(const s of this.relicParts)e+=s.cleanProgress;return e/this.relicParts.length}getOverallPolishProgress(){if(this.relicParts.length===0)return 0;let e=0;for(const s of this.relicParts)e+=s.polishProgress;return e/this.relicParts.length}spawnFloatingText(e,s,t=!1){const i=e.clone().project(this.camera),a=(i.x*.5+.5)*window.innerWidth,o=(-i.y*.5+.5)*window.innerHeight,r=document.createElement("div");r.className=t?"float-pop bonus":"float-pop",r.textContent=s,r.style.left=`${Math.max(80,Math.min(window.innerWidth-80,a))}px`,r.style.top=`${Math.max(90,Math.min(window.innerHeight-100,o))}px`,this.el.floating.appendChild(r),setTimeout(()=>r.remove(),1280)}triggerRadar(){this.radarTimer=4.2,this.foley.playRadarPulse(),this.el.btnRadar.classList.add("pulsing"),this.onboardStep===3&&(this.save.state.onboardingDone=!0,this.save.save()),this.updateOnboardingBanner()}awardCoins(e){e<=0||(this.save.state.coins+=e,this.save.state.totalEarned+=e,this.el.coins.textContent=String(this.save.state.coins),this.el.coinPill.classList.remove("coin-bump"),this.el.coinPill.offsetWidth,this.el.coinPill.classList.add("coin-bump"))}onPartJustCleaned(e,s){const t=Math.round(this.currentRelicDef.basePayout*.14*this.save.getPayoutMultiplier()*(1+(this.comboMultiplier-1)*.35));this.awardCoins(t),this.save.save(),this.camShake=.045,this.foley.playPartCleanPop();const i=new kt().setFromObject(e.mesh),a=new M;i.getCenter(a),this.particles.spawnCelebrationRing(a,.58,34),this.spawnFloatingText(s,`✨ ${e.name} Clean! +$${t}`),this.syncHudProgress(!0)}onRelicCompleted(){if(this.contractComplete)return;this.contractComplete=!0,this.celebrating=!0,this.isSpraying=!1,this.doubleClaimed=!1,this.save.state.onboardingDone=!0,this.camShake=.07,this.foley.updateSpray(!1,this.activeTool,!1,null,!1),this.foley.playContractComplete(),X.gameplayStop(),X.happytime(),this.currentRelic&&this.particles.spawnCelebrationRing(new M(0,this.currentRelic.centerY,0),this.currentRelic.radius*1.2,90);const e=this.rushMode&&this.rushTimeLeft>0,s=this.getOverallPolishProgress(),t=Math.max(0,1-this.contractElapsed/(this.currentRelicDef.rushTimeSec*1.45)),i=this.contractElapsed<=this.currentRelicDef.rushTimeSec*1.15||s>.35?3:2,a=Math.round(this.currentRelicDef.basePayout*this.save.getPayoutMultiplier()),o=Math.round(a*(t*.25+s*.35+(e?.85:0))),r=a+o;this.lastPayoutTotal=r,this.save.state.coins+=r,this.save.state.totalEarned+=r,this.save.state.contractsCompleted+=1;const l=this.save.state.records[this.currentRelicDef.id];this.save.state.records[this.currentRelicDef.id]={completed:!0,stars:Math.max(l?.stars??0,i),bestTimeSec:l?Math.min(l.bestTimeSec,this.contractElapsed):this.contractElapsed,rushCleared:!!(l?.rushCleared||e)},this.save.save(),this.el.onboardingToast.classList.add("hidden"),this.updateBoostVisibility(),setTimeout(()=>{if(!this.contractComplete)return;this.el.completeTitle.textContent=this.currentRelicDef.name,this.el.completeStars.textContent="★".repeat(i)+"☆".repeat(3-i),this.el.completeFlavor.textContent=e?"Rush Order delivered ahead of schedule! Collectors paid top dollar.":this.currentRelicDef.flavor,this.el.payoutBase.textContent=`+$${a}`,this.el.payoutBonus.textContent=`+$${o}`,this.el.payoutTotal.textContent=`+$${r}`,this.el.doublePayoutAmount.textContent=`+$${r}`,this.el.btnDoublePayout.classList.remove("hidden");const h=this.currentRelicDef.index<fe.length-1;this.el.btnNextRelic.textContent=h?`NEXT: ${fe[this.currentRelicDef.index+1].name.toUpperCase()} →`:"OPEN RELIC CONTRACTS →",this.el.btnReplayRush.classList.toggle("hidden",this.rushMode),this.el.completeModal.classList.remove("hidden"),this.syncHudProgress(!0)},1050)}syncHudProgress(e=!1){const s=this.getOverallCleanProgress()*100;this.el.cleanPct.textContent=`${s.toFixed(1)}%`,this.el.progressFill.style.width=`${Math.min(100,s)}%`,this.el.coins.textContent=String(this.save.state.coins),this.el.shopNotifDot.classList.toggle("hidden",!this.save.canAffordAnyUpgrade());for(const t of this.relicParts){const i=this.el.partsDots.querySelector(`[data-part="${t.id}"]`);i&&i.classList.toggle("done",t.cleaned);const a=this.el.partsList.querySelector(`[data-part-row="${t.id}"]`);if(a){a.classList.toggle("done",t.cleaned);const o=a.querySelector(".part-row-pct"),r=a.querySelector(".part-mini-fill"),l=Math.round(t.cleanProgress*100);o&&(o.textContent=t.cleaned?"✓":`${l}%`),r&&(r.style.width=`${l}%`)}}e&&(this.el.shopCoins.textContent=String(this.save.state.coins))}openShop(){this.foley.playClick(),this.paused=!0,this.isSpraying=!1,X.gameplayStop(),this.renderShop(),this.el.shopModal.classList.remove("hidden")}renderShop(){this.el.shopCoins.textContent=String(this.save.state.coins),this.el.shopGrid.innerHTML=Ie.map(e=>{const s=this.save.state.upgrades[e.id]??0,t=s>=e.maxLevel,i=this.save.getUpgradeCost(e.id),a=!t&&this.save.state.coins>=i,o=e.maxLevel===1?t?"UNLOCKED":"TOOL UNLOCK":`LVL ${s} / ${e.maxLevel}`;return`
        <div class="shop-item">
          <div>
            <div class="shop-item-head">
              <div class="shop-item-icon">${e.icon}</div>
              <div>
                <div class="shop-item-title">${e.name}</div>
                <div class="shop-item-lvl">${o}</div>
              </div>
            </div>
            <p class="shop-item-desc" style="margin-top:8px">${e.description}</p>
          </div>
          <button class="shop-buy-btn ${t?"maxed":""}" data-buy="${e.id}" ${a?"":"disabled"}>
            ${t?"✓ MAXED OUT":`UPGRADE • $${i}`}
          </button>
        </div>`}).join(""),this.el.shopGrid.querySelectorAll("[data-buy]").forEach(e=>{e.addEventListener("click",()=>{const s=e.dataset.buy;this.save.buyUpgrade(s)&&(this.foley.playPartCleanPop(),this.renderShop(),this.syncToolDock(),this.syncHudProgress(!0))})})}openContracts(){this.foley.playClick(),this.paused=!0,this.isSpraying=!1,X.gameplayStop(),this.renderContracts(),this.el.contractsModal.classList.remove("hidden")}renderContracts(){this.el.contractsGrid.innerHTML=fe.map(e=>{const s=this.save.isRelicUnlocked(e.index),t=this.save.state.records[e.id],i=e.index===this.currentRelicDef.index,a=t?"★".repeat(t.stars)+"☆".repeat(3-t.stars):s?"NEW":"LOCKED";return`
        <div class="contract-card ${i?"active-relic":""} ${s?"":"locked"}">
          <div>
            <div class="contract-top">
              <span>${e.tierLabel}</span>
              <span>${a}</span>
            </div>
            <div class="contract-name">${e.name}</div>
            <div class="contract-sub">${e.subtitle} • Base $${e.basePayout}</div>
          </div>
          <div class="contract-actions">
            ${s?`<button class="btn-primary" data-play-relic="${e.index}" data-rush="0">
                    ${i?"RESTORE":t?.completed?"REPLAY":"START"}
                  </button>
                  ${t?.completed?`<button class="btn-secondary" data-play-relic="${e.index}" data-rush="1">⚡ RUSH 2x</button>`:""}`:'<button class="btn-secondary" disabled>Complete Previous</button>'}
          </div>
        </div>`}).join(""),this.el.contractsGrid.querySelectorAll("[data-play-relic]").forEach(e=>{e.addEventListener("click",()=>{const s=Number(e.dataset.playRelic),t=e.dataset.rush==="1";this.closeModals(),this.loadRelic(s,t)})})}openSettings(){this.foley.playClick(),this.paused=!0,this.isSpraying=!1,X.gameplayStop(),this.el.settingsModal.classList.remove("hidden")}closeModals(){this.el.shopModal.classList.add("hidden"),this.el.contractsModal.classList.add("hidden"),this.el.settingsModal.classList.add("hidden"),this.el.completeModal.classList.add("hidden"),this.paused=!1,this.started&&!this.contractComplete&&X.gameplayStart()}bindEvents(){window.addEventListener("resize",()=>{const t=Math.min(window.devicePixelRatio||1,this.useBloom?2:1.35);this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(t),this.renderer.setSize(window.innerWidth,window.innerHeight),this.composer.setPixelRatio(t),this.composer.setSize(window.innerWidth,window.innerHeight),this.bloomPass.setSize(window.innerWidth,window.innerHeight),this.fxaaPass.uniforms.resolution.value.set(1/Math.max(1,window.innerWidth*t),1/Math.max(1,window.innerHeight*t)),this.el.cleanLabel.textContent=window.innerWidth<=860?this.currentRelicDef.name.toUpperCase():"RESTORATION"}),this.canvas.addEventListener("contextmenu",t=>t.preventDefault()),this.canvas.addEventListener("pointerdown",t=>{if(!(!this.started||this.paused)){if(t.pointerType==="touch"?(this.isTouchInput=!0,this.el.reticle.classList.add("hidden"),this.activeTouches.set(t.pointerId,{x:t.clientX,y:t.clientY})):(this.isTouchInput=!1,this.el.reticle.classList.remove("hidden")),this.contractComplete){this.inspectingMasterpiece&&(this.isRotatingDrag=!0,this.lastDragX=t.clientX);return}if(this.foley.unlock(),t.pointerType==="touch"&&this.activeTouches.size>=2){this.isSpraying=!1,this.isRotatingDrag=!0;let i=0;for(const a of this.activeTouches.values())i+=a.x;this.lastTwoFingerX=i/this.activeTouches.size;return}if(this.updatePointerCoords(t.clientX,t.clientY),t.button===2||t.button===1)this.isRotatingDrag=!0,this.lastDragX=t.clientX;else{this.isSpraying=!0,this.el.reticle.classList.add("spraying");try{this.canvas.setPointerCapture(t.pointerId)}catch{}}}}),window.addEventListener("pointermove",t=>{if(t.pointerType==="touch"&&this.activeTouches.has(t.pointerId)&&(this.activeTouches.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.activeTouches.size>=2)){let i=0;for(const r of this.activeTouches.values())i+=r.x;const a=i/this.activeTouches.size,o=a-this.lastTwoFingerX;this.lastTwoFingerX=a,this.turntableAngle+=o*.014,this.turntableTargetVel=Math.max(-5.5,Math.min(5.5,o*.28)),this.hasRotatedOnce=!0;return}if(this.updatePointerCoords(t.clientX,t.clientY),this.isRotatingDrag&&this.activeTouches.size<2){const i=t.clientX-this.lastDragX;this.lastDragX=t.clientX,this.turntableAngle+=i*.011,this.turntableTargetVel=Math.max(-5.5,Math.min(5.5,i*.24)),this.hasRotatedOnce=!0}});const e=t=>{if(t.pointerType==="touch"){this.activeTouches.delete(t.pointerId),this.activeTouches.size===0&&(this.isSpraying=!1,this.isRotatingDrag=!1,this.el.reticle.classList.remove("spraying"));return}t.button===2||t.button===1||this.inspectingMasterpiece?this.isRotatingDrag=!1:(this.isSpraying=!1,this.el.reticle.classList.remove("spraying"))};window.addEventListener("pointerup",e),window.addEventListener("pointercancel",e),window.addEventListener("blur",()=>{this.isSpraying=!1,this.isRotatingDrag=!1,this.activeTouches.clear(),this.keysDown.clear(),this.foley.updateSpray(!1,this.activeTool,!1,null,!1)}),document.addEventListener("visibilitychange",()=>{const t=document.hidden;this.foley.setHiddenMuted(t),t&&(this.isSpraying=!1,this.isRotatingDrag=!1,this.activeTouches.clear(),this.keysDown.clear(),this.foley.updateSpray(!1,this.activeTool,!1,null,!1),this.save.save())}),this.canvas.addEventListener("wheel",t=>{!this.started||this.paused||(t.preventDefault(),this.camDistanceScale=Math.max(.72,Math.min(1.38,this.camDistanceScale+t.deltaY*7e-4)))},{passive:!1}),window.addEventListener("keydown",t=>{if((t.code==="Space"||t.code==="ArrowUp"||t.code==="ArrowDown"||t.code==="ArrowLeft"||t.code==="ArrowRight")&&t.preventDefault(),!(t.repeat&&["1","2","3","4","q","Q","r","R","v","V","m","M"].includes(t.key))){if(this.keysDown.add(t.code),!this.started){(t.code==="Space"||t.code==="Enter")&&this.startWorkshop();return}if(t.code==="Escape"){this.paused?this.closeModals():this.openSettings();return}this.paused||(t.key==="1"?this.selectTool("water"):t.key==="2"?this.selectTool("foam"):t.key==="3"?this.selectTool("turbo"):t.key==="4"?this.selectTool("polish"):t.key==="q"||t.key==="Q"?this.triggerRadar():t.key==="r"||t.key==="R"?this.toggleAutoSpin():t.key==="v"||t.key==="V"?this.cycleCameraAngle():(t.key==="m"||t.key==="M")&&this.toggleMute())}}),window.addEventListener("keyup",t=>{this.keysDown.delete(t.code)}),this.el.btnPlay.addEventListener("click",t=>{t.stopPropagation(),this.startWorkshop()}),this.el.titleScreen.addEventListener("click",()=>{this.startWorkshop()}),this.el.onboardingToast.addEventListener("click",()=>{this.el.onboardingToast.classList.add("hidden")}),document.querySelectorAll(".tool-btn").forEach(t=>{t.addEventListener("click",()=>{this.selectTool(t.dataset.tool)})}),this.el.btnRadar.addEventListener("click",()=>this.triggerRadar()),this.el.btnAutoSpin.addEventListener("click",()=>this.toggleAutoSpin()),document.getElementById("btn-cam-angle").addEventListener("click",()=>this.cycleCameraAngle());const s=(t,i)=>{const a=document.getElementById(t),o=l=>{l.preventDefault(),this.btnRotDir=i,this.hasRotatedOnce=!0},r=()=>{this.btnRotDir===i&&(this.btnRotDir=0)};a.addEventListener("pointerdown",o),window.addEventListener("pointerup",r),a.addEventListener("pointerleave",r)};s("btn-rot-left",-1),s("btn-rot-right",1),document.getElementById("btn-shop").addEventListener("click",()=>this.openShop()),document.getElementById("btn-close-shop").addEventListener("click",()=>this.closeModals()),document.getElementById("btn-contracts").addEventListener("click",()=>this.openContracts()),document.getElementById("btn-close-contracts").addEventListener("click",()=>this.closeModals()),document.getElementById("btn-settings").addEventListener("click",()=>this.openSettings()),document.getElementById("btn-close-settings").addEventListener("click",()=>this.closeModals()),document.getElementById("btn-resume-settings").addEventListener("click",()=>this.closeModals()),document.getElementById("btn-mute").addEventListener("click",()=>this.toggleMute()),this.el.btnTurboBoost.addEventListener("click",async()=>{this.foley.playClick(),await X.requestRewardedAd()&&(this.surgeTimeLeft=45,this.updateBoostVisibility(),this.spawnFloatingText(new M(0,1.4,0),"⚡ 2x SUPER PRESSURE ACTIVE!",!0))}),this.el.btnDoublePayout.addEventListener("click",async()=>{if(this.doubleClaimed)return;this.foley.playClick(),await X.requestRewardedAd()&&(this.doubleClaimed=!0,this.save.state.coins+=this.lastPayoutTotal,this.save.state.totalEarned+=this.lastPayoutTotal,this.save.save(),this.el.btnDoublePayout.classList.add("hidden"),this.el.payoutTotal.textContent=`+$${this.lastPayoutTotal*2} (2x!)`,this.syncHudProgress(!0),this.foley.playPartCleanPop())}),this.el.btnNextRelic.addEventListener("click",async()=>{this.foley.playClick(),this.el.completeModal.classList.add("hidden"),this.save.state.contractsCompleted>=2&&await X.requestMidgameAd(),this.currentRelicDef.index<fe.length-1?(this.loadRelic(this.currentRelicDef.index+1,!1),X.gameplayStart()):this.openContracts()}),this.el.btnInspect360.addEventListener("click",()=>{this.foley.playClick(),this.inspectingMasterpiece=!0,this.el.completeModal.classList.add("hidden"),this.el.inspectBar.classList.remove("hidden")}),this.el.btnExitInspect.addEventListener("click",()=>{this.foley.playClick(),this.inspectingMasterpiece=!1,this.el.inspectBar.classList.add("hidden"),this.el.completeModal.classList.remove("hidden")}),this.el.btnReplayRush.addEventListener("click",()=>{this.foley.playClick(),this.el.completeModal.classList.add("hidden"),this.loadRelic(this.currentRelicDef.index,!0),X.gameplayStart()}),this.el.settingVolume.addEventListener("input",()=>{const t=Number(this.el.settingVolume.value)/100;this.save.state.settings.volume=t,this.foley.setVolume(t),this.save.save()}),this.el.settingTheme.addEventListener("change",()=>{const t=this.el.settingTheme.value;this.save.state.settings.theme=t,this.workshop.setTheme(t),document.body.classList.toggle("theme-dusk",t==="dusk"),this.save.save()}),this.el.settingQuality.addEventListener("change",()=>{const t=this.el.settingQuality.value;this.save.state.settings.quality=t,this.workshop.setQuality(t,this.renderer),this.useBloom=t==="high",this.bloomPass.enabled=this.useBloom;const i=Math.min(window.devicePixelRatio||1,this.useBloom?2:1.35);this.composer.setPixelRatio(i),this.composer.setSize(window.innerWidth,window.innerHeight),this.fxaaPass.uniforms.resolution.value.set(1/Math.max(1,window.innerWidth*i),1/Math.max(1,window.innerHeight*i)),this.save.save()}),document.getElementById("btn-reset-save").addEventListener("click",()=>{window.confirm("Reset all workshop funds, upgrades, and relic records?")&&(this.save.reset(),this.applySavedSettings(),this.closeModals(),this.loadRelic(0,!1))})}toggleMute(){this.save.state.settings.muted=!this.save.state.settings.muted,this.foley.setUserMuted(this.save.state.settings.muted),this.syncMuteIcons(),this.save.save()}toggleAutoSpin(){this.autoSpin=!this.autoSpin,this.el.btnAutoSpin.classList.toggle("active",this.autoSpin),this.hasRotatedOnce=!0,this.foley.playClick()}cycleCameraAngle(){this.camPresetIdx=(this.camPresetIdx+1)%xt.length,this.foley.playClick()}updatePointerCoords(e,s){this.pointerScreen.x=e,this.pointerScreen.y=s,this.pointerNDC.x=e/window.innerWidth*2-1,this.pointerNDC.y=-(s/window.innerHeight)*2+1,this.el.reticle.style.left=`${e}px`,this.el.reticle.style.top=`${s}px`}}async function gi(){const u=document.getElementById("loading-bar-fill"),e=document.getElementById("loading-screen"),s=document.getElementById("game-canvas");u.style.width="35%",await X.init(),X.loadingStart(),u.style.width="70%";const t=new fi(s);u.style.width="100%",X.loadingStop(),requestAnimationFrame(()=>{e.classList.add("hidden"),t.showTitle()})}gi();
