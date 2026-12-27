"""Run with Playwright and Chromium installed. CHROMIUM may point at a local browser."""
import os, tempfile, wave, io, struct, math
from pathlib import Path
from playwright.sync_api import sync_playwright

def beep():
    out=io.BytesIO()
    with wave.open(out,'wb') as f:
        f.setparams((2,2,44100,0,'NONE','NONE'))
        for i in range(4410):
            f.writeframesraw(struct.pack('<hh',int(10000*math.sin(i/12)),i))
    return out.getvalue()

with sync_playwright() as pw,tempfile.TemporaryDirectory() as tmp:
    b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    url=Path('memory.html').resolve().as_uri()
    def page():
        p=b.new_page(viewport={'width':390,'height':844})
        p.set_default_timeout(5000)
        p.goto(url)
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
        return p
    def download(p,btn,name):
        with p.expect_download() as d:
            p.click(btn)
        path=Path(tmp)/name
        d.value.save_as(path)
        return path
    def upload(p,id,data):
        p.set_input_files(id,data)
        p.wait_for_selector('#open:enabled',state='attached')
    p=page()
    image=os.getenv('COVER') or str(Path(tmp)/'base.png')
    if not os.getenv('COVER'):
        p.screenshot(path=image)
    upload(p,'#photo',image)
    cases=[('stéréo.wav',beep()),('long.wav',beep()+bytes(1048576))]
    if os.getenv('SAMPLE'):
        f=Path(os.getenv('SAMPLE'))
        cases.append((f.name,f.read_bytes()))
    for name,data in cases:
        upload(p,'#sound',dict(name=name,mimeType='audio/mpeg' if name.endswith('mp3') else 'audio/wav',buffer=data))
        memory=download(p,'#save','memory.png')
        original=memory.read_bytes()
        p.close()
        p=page()
        upload(p,'#png',str(memory))
        assert 'checksum passed' in p.inner_text('#note')
        assert p.evaluate("document.getElementById('cover').decode().then(()=>true)")
        assert download(p,'#extract','restored').read_bytes()==data
        assert download(p,'#save','again.png').read_bytes()==original
        if name.endswith('mp3') and os.getenv('OUTPUT'):
            Path(os.getenv('OUTPUT')).write_bytes(original)
            Path(os.getenv('OUTPUT')+'.mp3').write_bytes((Path(tmp)/'restored').read_bytes())
        print('Exact recovery and resave',name,len(data))
        broken=bytearray(original)
        broken[-18]^=1
        for damaged in (bytes(broken),original[:-4]):
            upload(p,'#png',dict(name='bad.png',mimeType='image/png',buffer=damaged))
            assert 'Damaged' in p.inner_text('#note')
        assert download(p,'#extract','still-ok').read_bytes()==data
    b.close()
