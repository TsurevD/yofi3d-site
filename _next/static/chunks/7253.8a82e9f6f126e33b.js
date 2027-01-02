"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[7253],{308:(e,r,t)=>{t.d(r,{_:()=>f});var v=t(7827),u=t(633),a=t(2413),i=t(4421);let s={uniforms:{tDiffuse:{value:null},h:{value:1/512}},vertexShader:`
      varying vec2 vUv;

      void main() {

        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

      }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float h;

    varying vec2 vUv;

    void main() {

    	vec4 sum = vec4( 0.0 );

    	sum += texture2D( tDiffuse, vec2( vUv.x - 4.0 * h, vUv.y ) ) * 0.051;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 3.0 * h, vUv.y ) ) * 0.0918;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 2.0 * h, vUv.y ) ) * 0.12245;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 1.0 * h, vUv.y ) ) * 0.1531;
    	sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 1.0 * h, vUv.y ) ) * 0.1531;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 2.0 * h, vUv.y ) ) * 0.12245;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 3.0 * h, vUv.y ) ) * 0.0918;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 4.0 * h, vUv.y ) ) * 0.051;

    	gl_FragColor = sum;

    }
  `},n={uniforms:{tDiffuse:{value:null},v:{value:1/512}},vertexShader:`
    varying vec2 vUv;

    void main() {

      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

    }
  `,fragmentShader:`

  uniform sampler2D tDiffuse;
  uniform float v;

  varying vec2 vUv;

  void main() {

    vec4 sum = vec4( 0.0 );

    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 4.0 * v ) ) * 0.051;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 3.0 * v ) ) * 0.0918;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 2.0 * v ) ) * 0.12245;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 1.0 * v ) ) * 0.1531;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 1.0 * v ) ) * 0.1531;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 2.0 * v ) ) * 0.12245;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 3.0 * v ) ) * 0.0918;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 4.0 * v ) ) * 0.051;

    gl_FragColor = sum;

  }
  `},f=u.forwardRef(({scale:e=10,frames:r=1/0,opacity:t=1,width:f=1,height:o=1,blur:m=1,near:l=0,far:c=10,resolution:x=512,smooth:d=!0,color:h="#000000",depthWrite:D=!1,renderOrder:U,...g},p)=>{let y,M,k=u.useRef(null),w=(0,i.D)(e=>e.scene),S=(0,i.D)(e=>e.gl),b=u.useRef(null);f*=Array.isArray(e)?e[0]:e||1,o*=Array.isArray(e)?e[1]:e||1;let[C,_,A,R,T,E,P]=u.useMemo(()=>{let e=new a.nWS(x,x),r=new a.nWS(x,x);r.texture.generateMipmaps=e.texture.generateMipmaps=!1;let t=new a.bdM(f,o).rotateX(Math.PI/2),v=new a.eaF(t),u=new a.CSG;u.depthTest=u.depthWrite=!1,u.onBeforeCompile=e=>{e.uniforms={...e.uniforms,ucolor:{value:new a.Q1f(h)}},e.fragmentShader=e.fragmentShader.replace("void main() {",`uniform vec3 ucolor;
           void main() {
          `),e.fragmentShader=e.fragmentShader.replace("vec4( vec3( 1.0 - fragCoordZ ), opacity );","vec4( ucolor * fragCoordZ * 2.0, ( 1.0 - fragCoordZ ) * 1.0 );")};let i=new a.BKk(s),m=new a.BKk(n);return m.depthTest=i.depthTest=!1,[e,t,u,v,i,m,r]},[x,f,o,e,h]),B=e=>{R.visible=!0,R.material=T,T.uniforms.tDiffuse.value=C.texture,T.uniforms.h.value=e/256,S.setRenderTarget(P),S.render(R,b.current),R.material=E,E.uniforms.tDiffuse.value=P.texture,E.uniforms.v.value=e/256,S.setRenderTarget(C),S.render(R,b.current),R.visible=!1},F=0;return(0,i.F)(()=>{b.current&&(r===1/0||F<r)&&(F++,y=w.background,M=w.overrideMaterial,k.current.visible=!1,w.background=null,w.overrideMaterial=A,S.setRenderTarget(C),S.render(w,b.current),B(m),d&&B(.4*m),S.setRenderTarget(null),k.current.visible=!0,w.overrideMaterial=M,w.background=y)}),u.useImperativeHandle(p,()=>k.current,[]),u.createElement("group",(0,v.A)({"rotation-x":Math.PI/2},g,{ref:k}),u.createElement("mesh",{renderOrder:U,geometry:_,scale:[1,-1,1],rotation:[-Math.PI/2,0,0]},u.createElement("meshBasicMaterial",{transparent:!0,map:C.texture,opacity:t,depthWrite:D})),u.createElement("orthographicCamera",{ref:b,args:[-f/2,f/2,o/2,-o/2,l,c]}))})},9392:(e,r,t)=>{t.d(r,{A:()=>v});let v=(0,t(1445).A)("grid-3x3",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M3 15h18",key:"5xshup"}],["path",{d:"M9 3v18",key:"fh3hqa"}],["path",{d:"M15 3v18",key:"14nvp0"}]])}}]);