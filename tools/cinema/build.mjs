// Compile the small local N-API context. This is used only by the MP4 exporter.
import fs from 'node:fs'
import path from 'node:path'
import {execFileSync} from 'node:child_process'

if(process.platform!=='darwin')throw new Error('This film exporter needs macOS and the Command Line Tools')
const base='.cache/cinema'
fs.mkdirSync(base,{recursive:true})
const header=path.resolve(process.execPath,'../../include/node')
if(!fs.existsSync(header+'/node_api.h'))throw new Error('Node.js headers not found at '+header)
const macros=execFileSync('clang++',['-dM','-E','-x','c++','-'],{encoding:'utf8',input:'#include <OpenGL/gl3.h>\n'})
const constants=Object.fromEntries([...macros.matchAll(/^#define GL_(\w+) (0x[0-9A-Fa-f]+|\d+)\s*$/gm)].map(([,k,v])=>[k,+v]))
fs.writeFileSync(base+'/constants.json',JSON.stringify(constants))
let functions='',names=''
function expose(name,code){
  functions+=code+'\n'
  names+='BIND('+name+')\n'
}
for(const [name,format] of Object.entries({
  activeTexture:1,attachShader:2,bindBuffer:2,bindBufferBase:3,bindRenderbuffer:2,bindTexture:2,
  bindVertexArray:1,blendColor:'ffff',blendEquation:1,blendEquationSeparate:2,blendFunc:2,blendFuncSeparate:4,
  blitFramebuffer:10,clear:1,clearColor:'ffff',clearDepth:'f',clearStencil:1,colorMask:4,compileShader:1,
  copyTexSubImage2D:8,copyTexSubImage3D:9,cullFace:1,deleteProgram:1,deleteShader:1,depthFunc:1,depthMask:1,
  detachShader:2,disable:1,disableVertexAttribArray:1,drawArrays:3,drawArraysInstanced:4,enable:1,
  enableVertexAttribArray:1,finish:0,flush:0,framebufferRenderbuffer:4,framebufferTexture2D:5,framebufferTextureLayer:5,
  frontFace:1,generateMipmap:1,lineWidth:'f',linkProgram:1,pixelStorei:2,polygonOffset:'ff',
  renderbufferStorage:4,renderbufferStorageMultisample:5,scissor:4,stencilFunc:3,stencilMask:1,stencilOp:3,
  texParameterf:'iif',texParameteri:3,uniformBlockBinding:3,useProgram:1,vertexAttribDivisor:2,viewport:4
})){
  const fmt=typeof format==='string'?format:'i'.repeat(format)
  const args=[...fmt].map((c,i)=>c.toUpperCase()+'('+i+')').join(',')
  expose(name,'GLFN('+name+',gl'+name[0].toUpperCase()+name.slice(1)+'('+args+'))')
}
for(const type of ['Buffer','VertexArray','Framebuffer','Renderbuffer','Texture']){
  expose('create'+type,'FN(create'+type+'){GLuint id;glGen'+type+'s(1,&id);return num(e,id);}')
  expose('delete'+type,'FN(delete'+type+'){BEGIN;GLuint id=I(0);glDelete'+type+'s(1,&id);return a.nil;}')
}
for(let n=1;n<=4;n++){
  for(const [suffix,type] of [['f','GLfloat'],['i','GLint'],['ui','GLuint']]){
    const un='uniform'+n+suffix,fn='glUniform'+n+suffix
    const args=Array.from({length:n},(_,i)=>(suffix==='f'?'F':'I')+'('+(i+1)+')').join(',')
    expose(un,'GLFN('+un+','+fn+'(I(0),'+args+'))')
    expose(un+'v','FN('+un+'v){BEGIN;size_t k;auto v=('+type+'*)a.data(1,nullptr,&k);if(v)'+fn+'v(I(0),k/'+n+',v);return a.nil;}')
  }
  expose('vertexAttrib'+n+'fv','GLFN(vertexAttrib'+n+'fv,glVertexAttrib'+n+'fv(I(0),(float*)a.data(1)))')
  if(n>1)expose('uniformMatrix'+n+'fv','FN(uniformMatrix'+n+'fv){BEGIN;size_t k;auto v=(float*)a.data(2,nullptr,&k);if(v)glUniformMatrix'+n+'fv(I(0),k/'+(n*n)+',I(1),v);return a.nil;}')
}
fs.writeFileSync(base+'/methods.inc',functions)
fs.writeFileSync(base+'/register.inc',names)
execFileSync('clang++',['-std=c++17','-DGL_SILENCE_DEPRECATION','-dynamiclib','-undefined','dynamic_lookup','-framework','OpenGL','-O2','-I'+base,'-I'+header,'tools/cinema/context.cpp','-o',base+'/context.node'],{stdio:'inherit'})
console.log('Native video backend built')
