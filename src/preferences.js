const key='bayside-gt-v1'

function read(name){
  try{
    const settings=JSON.parse(localStorage.getItem(name))
    if(settings&&typeof settings==='object'&&!Array.isArray(settings))return settings
  }catch{/* Private browsing or a malformed save */}
}

export function preferences(qualityCount,paintCount,climateCount){
  // Only read the old key on the first launch. The new car and timing
  // line have their own records. Start the new event enabled by default.
  const current=read(key)
  const prefs=current??read('bayside-86-v1')??{}
  const choice=(value,count)=>Number.isInteger(value)&&value>=0&&value<count?value:0
  const score=value=>Number.isFinite(value)&&value>0?value:0
  return {
    ...(current?.garage&&typeof current.garage==='object'?{garage:current.garage}:{}),
    quality:choice(prefs.quality,qualityCount),paint:choice(prefs.paint,paintCount),
    aa:typeof prefs.aa==='string'?prefs.aa:'Авто',
    climate:choice(prefs.climate,climateCount),muted:prefs.muted===true,
    leviathan:current?.leviathan!==false,
    record:score(current?.record),lap:score(current?.lap),pairBest:score(current?.pairBest)
  }
}

export function save(data){
  try{localStorage.setItem(key,JSON.stringify(data))}catch{/* Private browsing or full storage */}
}
