import {createRequire} from 'node:module'
import {createCanvas} from '@napi-rs/canvas'
import fs from 'node:fs'
const require=createRequire(import.meta.url)
const native=require('../../.cache/cinema/context.node')
const constants=require('../../.cache/cinema/constants.json')

// The exporter uses Three's renderer directly with an offscreen CGL context.
// Where ES and Core differ, translate only the dialect and upload conventions.
export function filmContext(width,height,debug=false){
  const device=native.init(width,height)
  console.log('Film device',device)
  const gl={...constants,...native,drawingBufferWidth:width,drawingBufferHeight:height,
    UNPACK_FLIP_Y_WEBGL:37440,UNPACK_PREMULTIPLY_ALPHA_WEBGL:37441,
    UNPACK_COLORSPACE_CONVERSION_WEBGL:37443,BROWSER_DEFAULT_WEBGL:37444,
    getContextAttributes:()=>({alpha:false,antialias:false,depth:true,stencil:false,preserveDrawingBuffer:true}),
    getInternalformatParameter:()=>native.query(constants.MAX_SAMPLES)>=4?[4]:[],
    getShaderPrecisionFormat:()=>({rangeMin:127,rangeMax:127,precision:23}),
    getParameter:p=>p===constants.VERSION?'WebGL 2.0 - offscreen CGL':native.query(p),
    getProgramParameter:(p,q)=>native.status(p,q,0),
    getShaderParameter:(s,q)=>native.status(s,q,1),
    getShaderInfoLog:s=>native.logText(s,1),
    getProgramInfoLog:p=>native.logText(p,0),
    getActiveUniform:(program,index)=>native.getBinding(program,index,0),
    getActiveAttrib:(program,index)=>native.getBinding(program,index,1),
    invalidateFramebuffer:()=>{},
    // Framebuffers are keys in Three's WeakMap.
    createFramebuffer:()=>({id:native.createFramebuffer()}),
    bindFramebuffer:(kind,obj)=>native.bindFramebuffer(kind,obj?.id||0),
    deleteFramebuffer:f=>native.deleteFramebuffer(f?.id||0),
    // Releasing a GL texture unbinds every slot that referenced it. A
    // subsequent allocation may immediately get the same integer name.
    // Give Three the distinct object identities of WebGLTexture so its
    // binding cache notices the new reflection after a resolution change.
    createTexture:()=>({id:native.createTexture()}),
    bindTexture:(target,t)=>native.bindTexture(target,t?.id||0),
    deleteTexture:t=>native.deleteTexture(t?.id||0),
    framebufferTexture2D:(target,point,face,t,level)=>native.framebufferTexture2D(target,point,face,t?.id||0,level),
    framebufferTextureLayer:(target,point,t,level,layer)=>native.framebufferTextureLayer(target,point,t?.id||0,level,layer),
    drawBuffers:bufs=>{if(bufs.length!==1)throw Error('Unexpected output layout');native.drawBuffer(bufs[0])}
  }
  const ext={EXT_color_buffer_float:{},EXT_color_buffer_half_float:{},OES_texture_float_linear:{},
    EXT_texture_filter_anisotropic:{MAX_TEXTURE_MAX_ANISOTROPY_EXT:34047,TEXTURE_MAX_ANISOTROPY_EXT:34046}}
  gl.getExtension=k=>ext[k]||null
  const sources=new Map()
  gl.shaderSource=(id,source)=>{
    const core=source.replace('#version 300 es','#version 410 core')
      .replace(/^\s*precision\s+\w+\s+\w+\s*;/gm,'')
      .replace(/\b(lowp|mediump|highp)\b/g,'')
    sources.set(id,core)
    native.shaderSource(id,core)
  }
  gl.getShaderSource=id=>sources.get(id)
  gl.compileShader=id=>{
    native.compileShader(id)
    if(!native.status(id,gl.COMPILE_STATUS,1)){
      fs.writeFileSync('.cache/cinema/error.glsl',sources.get(id))
      throw Error('GLSL '+id+' '+native.logText(id,1))
    }
  }
  gl.linkProgram=id=>{
    native.linkProgram(id)
    if(!native.status(id,gl.LINK_STATUS,0))throw Error('Program '+id+' '+native.logText(id,0))
  }
  const loc=native.getUniformLocation
  gl.getUniformLocation=(p,name)=>{const n=loc(p,name);return n<0?null:n}
  // GL 4.1 allocates each mip explicitly. The 3D density fields have 1 level.
  function shape(f){
    if(f===gl.DEPTH_COMPONENT16||f===gl.DEPTH_COMPONENT24||f===gl.DEPTH_COMPONENT32F)
      return [gl.DEPTH_COMPONENT,gl.UNSIGNED_INT]
    if(f===gl.R8||f===gl.R16F)return [gl.RED,gl.UNSIGNED_BYTE]
    return [gl.RGBA,gl.UNSIGNED_BYTE]
  }
  gl.texStorage2D=(target,levels,f,w,h)=>{
    const [format,type]=shape(f)
    native.texParameteri(target,gl.TEXTURE_MAX_LEVEL,levels-1)
    for(let i=0;i<levels;i++)native.texImage2D(target,i,f,Math.max(1,w>>i),Math.max(1,h>>i),0,format,type,null)
  }
  gl.texStorage3D=(target,levels,f,w,h,d)=>{
    const [format,type]=shape(f)
    native.texParameteri(target,gl.TEXTURE_MAX_LEVEL,levels-1)
    for(let i=0;i<levels;i++)native.texImage3D(target,i,f,Math.max(1,w>>i),Math.max(1,h>>i),Math.max(1,d>>i),0,format,type,null)
  }
  let flip=false
  gl.pixelStorei=(k,value)=>{
    if(k===gl.UNPACK_FLIP_Y_WEBGL)flip=!!value
    if(k<37440||k>37444)native.pixelStorei(k,value)
  }
  const pixels=src=>{
    if(!src||ArrayBuffer.isView(src))return src
    const {width:w,height:h}=src
    const canvas=createCanvas(w,h),ctx=canvas.getContext('2d')
    if(flip){ctx.translate(0,h);ctx.scale(1,-1)}
    ctx.drawImage(src,0,0,w,h)
    return ctx.getImageData(0,0,w,h).data
  }
  gl.texSubImage2D=(...params)=>{
    const src=params.at(-1)
    if(params.length===7)params.splice(4,0,src.width,src.height)
    params[8]=pixels(params[8])
    native.texSubImage2D(...params)
  }
  gl.texImage2D=(...params)=>{
    const src=params.at(-1)
    if(params.length===6)params.splice(3,0,src.width,src.height,0)
    params[8]=pixels(params[8])
    native.texImage2D(...params)
  }
  for(const key of Object.keys(native)){
    if(!/^uniform(?:Matrix)?[1234](?:ui|i|f)v$/.test(key)&&!key.startsWith('vertexAttrib') || !key.endsWith('v'))continue
    const Type=key.endsWith('uiv')?Uint32Array:key.endsWith('iv')?Int32Array:Float32Array
    if(key.includes('Matrix'))gl[key]=(id,transpose,v)=>native[key](id,transpose,v instanceof Type?v:new Type(v))
    else gl[key]=(id,v)=>native[key](id,v instanceof Type?v:new Type(v))
  }
  if(debug)for(const name of Object.keys(gl)){
    if(typeof gl[name]!=='function'||name==='getError')continue
    const original=gl[name]
    gl[name]=(...args)=>{
      const val=original(...args),err=native.getError()
      if(err)throw Error('GL '+err.toString(16)+' at '+name+' '+args.map(a=>String(a).slice(0,28)))
      return val
    }
  }
  return gl
}
