// Minimal off-screen GL 4.1 backend for rendering the project's film on macOS.
// No window, screen APIs or access to the user's desktop. The default target
// is a private colour attachment allocated at the requested film resolution.
#include <OpenGL/gl3.h>
#include <OpenGL/OpenGL.h>
#include <node_api.h>
#include <algorithm>
#include <cmath>
#include <cstdio>
#include <string>
#include <vector>
#include <cstdint>
using String=std::string;
using V=napi_value;
static GLuint output=0;
static CGLContextObj context;
static int width,height;
static V str(napi_env e,const char* v){V out;napi_create_string_utf8(e,v,NAPI_AUTO_LENGTH,&out);return out;}
static V num(napi_env e,double x){V out;napi_create_double(e,x,&out);return out;}
static V fail(napi_env e,const char* s){napi_throw_error(e,nullptr,s);return nullptr;}
struct Args{
 napi_env e; V args[16]={},nil; size_t n=16;
 Args(napi_env env,napi_callback_info info):e(env){
   napi_get_cb_info(e,info,&n,args,nullptr,nullptr);napi_get_undefined(e,&nil);
 }
 double number(int i){
   double x=0;
   if(i>=int(n))return 0;
   if(napi_get_value_double(e,args[i],&x)!=napi_ok){
     bool b=false;napi_get_value_bool(e,args[i],&b);return b;
   }
   return x;
 }
 String text(int i){
   size_t len=0;napi_get_value_string_utf8(e,args[i],nullptr,0,&len);
   String s(len+1,0);napi_get_value_string_utf8(e,args[i],s.data(),s.size(),&len);s.resize(len);return s;
 }
 void* data(int i,size_t* bytes=nullptr,size_t* count=nullptr){
   void* p=nullptr;size_t n=0;
   napi_typedarray_type type;
   if(napi_get_typedarray_info(e,args[i],&type,&n,&p,nullptr,nullptr)!=napi_ok){if(bytes)*bytes=0;if(count)*count=0;return nullptr;}
   static const size_t sizes[]={1,1,1,2,2,4,4,4,8,8,8,2};
   if(bytes)*bytes=n*sizes[(int)type];
   if(count)*count=n;
   return p;
 }
};
#define FN(name) static V name(napi_env e,napi_callback_info info)
#define BEGIN Args a(e,info)
#define I(i) ((GLint)a.number(i))
#define F(i) ((GLfloat)a.number(i))
#define OFF(i) ((const void*)uintptr_t(I(i)))
#define GLFN(name,call) FN(name){BEGIN; call;return a.nil;}
#define RET(name,value) FN(name){BEGIN;return num(e,value);}
#define BIND(name) {V f;napi_create_function(e,#name,NAPI_AUTO_LENGTH,name,nullptr,&f);napi_set_named_property(e,exports,#name,f);}
FN(init){
 BEGIN;
 if(context)return fail(e,"Video context already active");
 width=I(0);height=I(1);
 if(width<4||width>8192||height<4||height>8192)return fail(e,"Invalid video size");
 CGLPixelFormatAttribute req[]={kCGLPFAOpenGLProfile,CGLPixelFormatAttribute(kCGLOGLPVersion_GL4_Core),
  kCGLPFAAccelerated,CGLPixelFormatAttribute(0)};
 CGLPixelFormatObj fmt=nullptr;GLint n=0;
 auto x=CGLChoosePixelFormat(req,&fmt,&n);
 if(!fmt||x)return fail(e,CGLErrorString(x));
 auto err=CGLCreateContext(fmt,nullptr,&context);CGLReleasePixelFormat(fmt);
 if(err)return fail(e,CGLErrorString(err));
 CGLSetCurrentContext(context);
 glGenFramebuffers(1,&output);
 glBindFramebuffer(GL_FRAMEBUFFER,output);
 GLuint color,depth;
 glGenRenderbuffers(1,&color);
 glBindRenderbuffer(GL_RENDERBUFFER,color);
 glRenderbufferStorage(GL_RENDERBUFFER,GL_RGBA8,width,height);
 glFramebufferRenderbuffer(GL_FRAMEBUFFER,GL_COLOR_ATTACHMENT0,GL_RENDERBUFFER,color);
 glGenRenderbuffers(1,&depth);
 glBindRenderbuffer(GL_RENDERBUFFER,depth);
 glRenderbufferStorage(GL_RENDERBUFFER,GL_DEPTH_COMPONENT24,width,height);
 glFramebufferRenderbuffer(GL_FRAMEBUFFER,GL_DEPTH_ATTACHMENT,GL_RENDERBUFFER,depth);
 glBindRenderbuffer(GL_RENDERBUFFER,0);
 glViewport(0,0,width,height);glScissor(0,0,width,height);
 glEnable(GL_TEXTURE_CUBE_MAP_SEAMLESS);glEnable(GL_PROGRAM_POINT_SIZE);
 if(glCheckFramebufferStatus(GL_FRAMEBUFFER)!=GL_FRAMEBUFFER_COMPLETE)return fail(e,"Incomplete output target");
 return str(e,(const char*)glGetString(GL_RENDERER));
}
FN(frame){
 BEGIN; size_t bytes=0;void* pixels=a.data(0,&bytes);
 if(!pixels||bytes!=size_t(width)*height*4)return fail(e,"Frame size mismatch");
 GLint prev;glGetIntegerv(GL_READ_FRAMEBUFFER_BINDING,&prev);
 glBindFramebuffer(GL_READ_FRAMEBUFFER,output);
 glReadPixels(0,0,width,height,GL_RGBA,GL_UNSIGNED_BYTE,pixels);
 glBindFramebuffer(GL_READ_FRAMEBUFFER,prev);
 // Integrate real subframe poses in linear light with a 16-bit transfer LUT.
 const int phase=I(1),samples=I(2);
 if(samples>1){
   if(phase<0||phase>=samples||samples>32)return fail(e,"Invalid exposure phase");
   static std::vector<uint32_t> sum;
   static uint32_t decode[256];
   static uint8_t encode[65536];
   if(sum.empty()){
     sum.resize(bytes);
     for(int i=0;i<256;i++){
       double v=i/255.;
       decode[i]=std::lround(65535.*(v<.04045?v/12.92:std::pow((v+.055)/1.055,2.4)));
     }
     for(int i=0;i<65536;i++){
       double l=i/65535.;
       encode[i]=std::lround(255.*(l<.0031308?12.92*l:1.055*std::pow(l,1./2.4)-.055));
     }
   }
   auto pix=static_cast<uint8_t*>(pixels);
   if(!phase){
     for(size_t i=0;i<bytes;i++)sum[i]=decode[pix[i]];
   }else if(phase+1<samples){
     for(size_t i=0;i<bytes;i++)sum[i]+=decode[pix[i]];
   }else{
     const float inv=1.f/samples;
     for(size_t i=0;i<bytes;i++)pix[i]=encode[std::min(65535,int((sum[i]+decode[pix[i]])*inv+.5f))];
   }
 }
 return num(e,glGetError());
}
FN(query){
 BEGIN;
 if(I(0)==GL_VERSION||I(0)==GL_VENDOR||I(0)==GL_RENDERER)return str(e,(const char*)glGetString(I(0)));
 GLint v[64]={};
 glGetIntegerv(I(0),v);
 if(I(0)!=GL_VIEWPORT&&I(0)!=GL_SCISSOR_BOX)return num(e,v[0]);
 V out;napi_create_array_with_length(e,4,&out);
 for(int i=0;i<4;i++)napi_set_element(e,out,i,num(e,v[i]));
 return out;
}
FN(getBinding){
 BEGIN;
 GLint size=0;GLuint type=0;char name[2048]={};
 if(I(2))glGetActiveAttrib(I(0),I(1),sizeof name,nullptr,&size,&type,name);
 else glGetActiveUniform(I(0),I(1),sizeof name,nullptr,&size,&type,name);
 V o;napi_create_object(e,&o);
 napi_set_named_property(e,o,"name",str(e,name));napi_set_named_property(e,o,"size",num(e,size));
 napi_set_named_property(e,o,"type",num(e,type));return o;
}
FN(shaderSource){
 BEGIN;String s=a.text(1);const char* p=s.c_str();glShaderSource(I(0),1,&p,nullptr);return a.nil;
}
FN(logText){
 BEGIN;char buffer[8192]={};
 if(I(1))glGetShaderInfoLog(I(0),sizeof buffer,nullptr,buffer);
 else glGetProgramInfoLog(I(0),sizeof buffer,nullptr,buffer);
 return str(e,buffer);
}
FN(status){
 BEGIN;GLint v[8]={};
 if(I(2))glGetShaderiv(I(0),I(1),v);else glGetProgramiv(I(0),I(1),v);
 return num(e,v[0]);
}
FN(bufferData){
 BEGIN;size_t bytes=0;const void* data=a.data(1,&bytes);
 glBufferData(I(0),data?bytes:I(1),data,I(2));return a.nil;
}
FN(bufferSubData){
 BEGIN;size_t bytes=0,count=0;const char* data=(const char*)a.data(2,&bytes,&count);
 if(!count)return a.nil;
 const size_t offset=I(3),num=I(4)?I(4):count-offset;
 if(offset>count||num>count-offset)return fail(e,"Update out of range");
 glBufferSubData(I(0),I(1),num*(bytes/count),data+offset*(bytes/count));return a.nil;
}
FN(texImage2D){
 BEGIN;glTexImage2D(I(0),I(1),I(2),I(3),I(4),I(5),I(6),I(7),a.data(8));return a.nil;
}
FN(texImage3D){
 BEGIN;glTexImage3D(I(0),I(1),I(2),I(3),I(4),I(5),I(6),I(7),I(8),a.data(9));return a.nil;
}
GLFN(texSubImage2D,glTexSubImage2D(I(0),I(1),I(2),I(3),I(4),I(5),I(6),I(7),a.data(8)))
GLFN(texSubImage3D,glTexSubImage3D(I(0),I(1),I(2),I(3),I(4),I(5),I(6),I(7),I(8),I(9),a.data(10)))
GLFN(bindFramebuffer,glBindFramebuffer(I(0),I(1)?I(1):output))
GLFN(drawBuffer,glDrawBuffer(I(0)==GL_BACK?GL_COLOR_ATTACHMENT0:I(0)))
GLFN(bindAttribLocation,glBindAttribLocation(I(0),I(1),a.text(2).c_str()))
RET(getAttribLocation,glGetAttribLocation(I(0),a.text(1).c_str()))
RET(getUniformLocation,glGetUniformLocation(I(0),a.text(1).c_str()))
RET(getError,glGetError())
RET(checkFramebufferStatus,glCheckFramebufferStatus(I(0)))
RET(createProgram,glCreateProgram())
RET(createShader,glCreateShader(I(0)))
GLFN(vertexAttribPointer,glVertexAttribPointer(I(0),I(1),I(2),I(3),I(4),OFF(5)))
GLFN(vertexAttribIPointer,glVertexAttribIPointer(I(0),I(1),I(2),I(3),OFF(4)))
GLFN(drawElements,glDrawElements(I(0),I(1),I(2),OFF(3)))
GLFN(drawElementsInstanced,glDrawElementsInstanced(I(0),I(1),I(2),OFF(3),I(4)))
#include "methods.inc"
NAPI_MODULE_INIT(){napi_env e=env;
 BIND(init) BIND(frame) BIND(query) BIND(getBinding) BIND(logText) BIND(status)
 BIND(shaderSource) BIND(bufferData) BIND(bufferSubData)
 BIND(texImage2D) BIND(texImage3D) BIND(texSubImage2D) BIND(texSubImage3D)
 BIND(bindFramebuffer) BIND(drawBuffer) BIND(bindAttribLocation) BIND(getAttribLocation)
 BIND(getUniformLocation) BIND(getError) BIND(checkFramebufferStatus)
 BIND(createProgram) BIND(createShader) BIND(vertexAttribPointer) BIND(vertexAttribIPointer)
 BIND(drawElements) BIND(drawElementsInstanced)
 #include "register.inc"
 return exports;
}
