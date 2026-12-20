import {GRID} from './track.js'

export const get=id=>document.getElementById(id)
const format=n=>Math.round(n).toLocaleString('ru-RU')
const two=n=>String(n).padStart(2,'0')
export const stopwatch=s=> Math.floor(s/60)+':'+two(Math.floor(s%60))+'.'+two(Math.floor(100*s)%100)

function dial(){
  const polar=(deg,r)=>[120+Math.sin(deg*Math.PI/180)*r,120-Math.cos(deg*Math.PI/180)*r]
  const arc=(start,end,r)=>'M'+polar(start,r)+' A'+r+' '+r+' 0 '+(end-start>180?1:0)+' 1 '+polar(end,r)
  const path=(d,col,w,attr='')=>'<path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="'+w+'" '+attr+'/>'
  let svg=path(arc(-129,129,109),'#ffffff60',2)
    +path(arc(-129,129,100),'#22283399',10)
    +path(arc(77,129,100),'#ff4e30a6',10)
    +path(arc(-129,129,100),'#fff',8,'id="rpm" pathLength="1"')
  for(let i=0;i<=40;i++){
    const angle=-129+i*258/40
    const major=i%5===0
    const color=i>=32?'#ff6541':'white'
    svg+=path('M'+polar(angle,94)+' L'+polar(angle,major?82:89),color,major?2.2:1)
    if(major){
      const [x,y]=polar(angle,73)
      svg+='<text x="'+x+'" y="'+(y+4)+'" fill="'+color+'" font-size="12" font-weight="bold" text-anchor="middle">'+(i/5)+'</text>'
    }
  }
  const a=arc(138,222,99)
  svg+=path(a,'#143849',7)+path(a,'#65efff',5,'id="fuel" pathLength="1"')
  get('dial').innerHTML=svg
}

function mapView(track) {
  const bg=document.createElement('canvas')
  const c=get('map'),ctx=c.getContext('2d')
  bg.width=c.width;bg.height=c.height
  const g=bg.getContext('2d')
  const x=n=>n*.744+363
  const y=n=>n*.744+207
  g.lineJoin='round'
  g.lineCap='round'
  g.beginPath()
  for(const p of track.points)g.lineTo(x(p.x),y(p.z))
  g.closePath()
  g.strokeStyle='#151e2cc9';g.lineWidth=19;g.stroke()
  g.strokeStyle='#fcfcfccc';g.lineWidth=9;g.stroke()
  const line=track.at(GRID)
  g.fillStyle='#151e2c'
  g.fillRect(x(line.x)-15,y(line.z)-5,30,10)
  g.fillStyle='white'
  for(let i=0;i<6;i++)g.fillRect(x(line.x)-15+i*5,y(line.z)-5+i%2*5,5,5)
  function marker(car,color,scale){
    ctx.save()
    ctx.translate(x(car.x),y(car.z));ctx.rotate(-car.heading)
    ctx.scale(scale,scale)
    ctx.lineJoin='round'
    ctx.fillStyle=color;ctx.strokeStyle='#fff';ctx.lineWidth=3.4
    ctx.beginPath();ctx.moveTo(0,-25);ctx.lineTo(17,18);ctx.lineTo(0,11);ctx.lineTo(-17,18)
    ctx.closePath();ctx.fill();ctx.stroke()
    ctx.restore()
  }
  return (car,team)=>{
    ctx.clearRect(0,0,c.width,c.height)
    ctx.drawImage(bg,0,0)
    if(team?.active){
      // A small halo remains visible even when both arrows overlap.
      ctx.beginPath()
      ctx.arc(x(team.car.x),y(team.car.z),team.near?23:16,0,2*Math.PI)
      ctx.fillStyle='#15355e';ctx.fill()
      ctx.strokeStyle='#65efff';ctx.lineWidth=5;ctx.stroke()
      marker(team.car,'#65efff',.56)
    }
    marker(car,'#ff562a',1)
  }
}

export function createHUD(track){
  dial()
  const map=mapView(track)
  let hideMessage
  function say(msg){
    clearTimeout(hideMessage)
    get('notice').textContent=msg
    get('notice').classList.add('show')
    hideMessage=setTimeout(()=>get('notice').classList.remove('show'),1580)
  }
  const write=(id,val)=>{
    const node=get(id)
    if(node.textContent!==String(val))node.textContent=val
  }
  return {
    say,
    pair(team){
      get('linkInfo').hidden=!team.active
      get('pairGuide').hidden=!team.active
      write('pairLabel',team.active?'Вкл':'Выкл')
      write('pairBest',team.best.toFixed(2)+' с')
      if(team.active){
        write('separation',Math.round(team.distance)+' м')
        write('linkTime',team.link.toFixed(2)+' с')
        get('linkInfo').classList.toggle('matched',team.near)
      }
    },
    records(run){
      write('best',format(run.record))
      write('lapbest',run.bestLap?stopwatch(run.bestLap):'—')
    },
    update(car,run,started,team){
      map(car,team)
      write('score',format(run.total))
      write('lap',run.outlap?'—':two(run.lap))
      write('time',run.outlap?'до старта':stopwatch(run.lapTime))
      write('speed',Math.round(car.speed*3.6))
      write('gear',car.gear===-1?'R':car.gear)
      get('rpm').setAttribute('stroke-dasharray',car.rpm/8000+' 1')
      get('rpm').setAttribute('stroke',car.rpm>=6400?'#ff512a':'white')
      get('fuel').setAttribute('stroke-dasharray',car.boost+' 1')
      get('combo').hidden=run.chain<1
      if(run.chain>=1){
        write('chain','+'+format(run.chain))
        write('multi','×'+run.multiplier)
        get('grace').style.transform='scaleX('+run.grace/1.55+')'
      }
      get('keys').style.opacity=started?'0':'1'
    }
  }
}
