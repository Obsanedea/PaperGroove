const fs=require('node:fs'),assert=require('node:assert/strict')
const core=fs.readFileSync('index.html','utf8').split('<script>')[1].split('// Interface')[0]
const {encode,decode,scan,ink,projection,limit,words}=Function(core+';return {encode,decode,scan,ink,projection,limit,words}')()
const input=Float32Array.from({length:limit},(_,i)=>.55*Math.sin(i*.3)+.12*Math.sin(i*.11))
const data=encode(input),expected=decode(data).samples
assert.equal(expected.length,limit)
let error=expected.reduce((s,x,i)=>s+(x-input[i])**2,0)
assert.ok(Math.sqrt(error/limit)<.1)
let broken=data.slice()
broken.fill(0,500,1500)
assert.deepEqual(decode(broken).samples,expected)
broken=data.slice()
broken[1]^=1;broken[words+1]^=1
assert.equal(decode(broken),undefined)
console.log('Audio round trip, burst repair and corruption rejection passed')
for(let mode of [0,1,2]){
  let W=mode?1512:1080,H=W,gray=new Uint8Array(W*H)
  let map=projection([[5,6],[353,10],[358,354],[12,350]])
  let seed=7
  for(let i=0;i<gray.length;i++){
    let x=(i%W+.5)*360/W,y=(Math.floor(i/W)+.5)*360/H
    if(mode===1)[x,y]=[y,360-x]
    if(mode===2)[x,y]=map(x,y)
    seed=(Math.imul(seed,1664525)+1013904223)>>>0
    gray[i]=(ink(x,y,data)?25:210)+(seed%40)
  }
  let read=scan(gray,W,H)
  assert.ok(read,'scan '+mode)
  assert.deepEqual(read.samples,expected)
  console.log(['Plain','Rotated','Perspective'][mode]+' with noise passed')
}