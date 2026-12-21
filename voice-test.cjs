const fs=require('node:fs')
const core=fs.readFileSync('voice.html','utf8').split('<script>')[1].split('async function transcode')[0]
const {packet,unpack,formats,raster,protect,repair,scanPage,K,PW,PH}=Function(core+';return {packet,unpack,formats,raster,protect,repair,scanPage,K,PW,PH}')()
const assert=require('node:assert/strict')
let seed=2222
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
for(let v of [0,1,2]){
  let [,n,seconds]=formats[v],bytes=Uint8Array.from({length:seconds*25*Math.ceil(n/8)},()=>rand()*256)
  for(let j=Math.ceil(n/8)-1;j<bytes.length;j+=Math.ceil(n/8))bytes[j]&=255<<(8-n%8)
  let a=packet(bytes,v,seconds*8000,1,1,1000)
  assert.deepEqual(unpack(a).bytes,bytes)
  let block=protect(a.slice(0,K))
  for(let i=0;i<54;i++)block[(i*17+i*2)%255]^=5
  assert.equal(repair(block),54);assert.deepEqual(block.slice(0,K),a.slice(0,K))
}
function simulate(mode,s=4){
  let a=packet(Uint8Array.from({length:9000},()=>Math.floor(rand()*16)*16),1,720000,1,1,4)
  let grid=raster(a),W=PW*s,H=PH*s,gray=new Uint8Array(W*H)
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    let u=(x+.5)/W-.5,v=(y+.5)/H-.5
    if(mode===1){u=-u;v=-v}
    let d=mode>=2?(1.12+.08*u-.04*v+(mode>=3?.038:0)*(u*u+v*v)):1
    let i=(u*d+.5)*PW,j=(v*d+.5)*PH
    if(mode>=2){i+=v*9;j-=u*9}
    if(mode===6){j+=14*Math.sin(Math.PI*(u+.5))*(.5-v);i+=9*Math.sin((v+.5)*Math.PI)}
    if(mode>=4)i+=1.3*Math.sin(v*9)
    let black=i>=0&&i<PW&&j>=0&&j<PH&&grid[Math.floor(j)*PW+Math.floor(i)]
    if(mode>=5&&x>W*.31&&x<W*.36&&y>H*.38&&y<H*.53)black=false
    let value=black?24:242
    if(mode>=2)value=value*(.8+.36*u)+26*(rand()-.5)
    gray[y*W+x]=Math.max(0,Math.min(255,value))
  }
  if(mode>=2)for(let pass=0;pass<2;pass++){
    let original=gray.slice()
    for(let j=W+1;j<gray.length-W-1;j++)gray[j]=(original[j]*2+original[j-1]+original[j+1]+original[j-W]+original[j+W])/6
  }
  let answer=scanPage(gray,W,H)
  console.log('Camera test',mode,W,H,answer?.fixed,answer?.max)
  assert.ok(answer);assert.deepEqual(answer.a,a)
}
for(let mode=0;mode<=6;mode++)simulate(mode)
