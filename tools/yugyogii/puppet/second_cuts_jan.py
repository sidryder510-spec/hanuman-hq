# second_cuts_jan.py [story...]: makes the second versions of the ten 6-15 Jan 2027 videos (Sid 30 Dec 2026 "Yes, start"): short ending, no share asks, source on screen in five
import json,os,re,sys,subprocess
H=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')+'/';E=H+'teams/yugyogii/episodes/';P=H+'tools/yugyogii/puppet/';sys.path.insert(0,P)
import numpy as np, recut as R, reel_cut as C
CTA='inserts-2026-12-30-cta'
MID={'lakshman-neend':12,'kuber':16,'gilhari':17,'vastu':17,'narad-shrap':15,'jalandhar':16,'hanuman-dhwaj':13,'yaduvansh':10,'kaushalya':13,'nandi':16}
# lesson kept only where it is the story's own ending: end second inside the line, text, pill/caption edits
LES={'kuber':(23,3.06,'भूखे चोर का एक दीया भी महादेव ने गिन लिया।'),'vastu':(22,3.80,'घर बनाइए, तो एक थाली उनकी भी, जिन पर घर खड़ा है।')}
LESX={'kuber':[(", 'शिव भक्तों को सुनाइए', 2.6",''),("'. Tell a Shiva devotee.'","'.'")],'vastu':[(", 'घर में बताइए', 2.8",''),("'. Tell your family.'","'.'")]}
DROP={'lakshman-neend':22,'gilhari':23,'narad-shrap':23,'jalandhar':22,'hanuman-dhwaj':22,'yaduvansh':21,'kaushalya':21,'nandi':22}
REELSWAP={'kaushalya':{21:20},'nandi':{22:21}}   # the reel ends on this story line instead of the lesson
# lines the shorter reels need back (independent fact and natural-speech check, 30 Dec); gilhari 5 is its spoken folk-tale line
ADD={'gilhari':[5],'lakshman-neend':[2],'jalandhar':[8,12],'hanuman-dhwaj':[4],'kaushalya':[16],'nandi':[5,19]};OUT={'hanuman-dhwaj':[7],'nandi':[10]}
# group B, source on screen: line, recut spec, new beat edits, source card
SRC={
 'lakshman-neend':(3,{'cut_s':[1.80,4.30],'text':'लक्ष्मण धनुष लेकर जागते रहे। तभी उनके सामने निद्रा देवी आईं।'},[("P(3, 'लोक कथा', 'निद्रा देवी आईं', 2.6)","P(3, 'लक्ष्मण जागते रहे')"),("Lakshmana stayed awake. A folk tale says ', {k: 'the goddess of sleep'}, ' came to him.'","Lakshmana stayed awake. Then ', {k: 'the goddess of sleep'}, ' came to him.'")],'ये लोक कथा है'),
 'vastu':(2,{'keep_s':[1.72,99],'text':'बात तब की है जब महादेव और अंधकासुर लड़ रहे थे।'},[("P(2, 'मत्स्य पुराण', 'महादेव और अंधकासुर', 2.0)","P(2, 'महादेव और अंधकासुर')"),("'The Matsya Purana says: when Mahadev was '","'It was when Mahadev was '")],'मत्स्य पुराण की कथा'),
 'narad-shrap':(6,{'keep_s':[1.98,99],'text':'ब्रह्मा जी ग़ुस्से से काँपने लगे।'},[("P(6, 'ब्रह्मवैवर्त पुराण', 'ग़ुस्से से काँपे', 1.8)","P(6, 'ग़ुस्से से काँपे')"),("'The Brahma Vaivarta Purana says Brahma '","'Brahma '")],'ब्रह्मवैवर्त पुराण'),
 'yaduvansh':(2,{'keep_s':[2.30,99],'text':'युद्ध को छत्तीस साल हो चुके थे। एक दिन द्वारका में तीन बड़े ऋषि आए।'},[("P(2, 'महाभारत, मौसल पर्व', 'युद्ध के 36 साल बाद', 2.4)","P(2, 'युद्ध के 36 साल बाद')"),("'The Mausala Parva: 36 years after the war, '","'36 years after the war, '")],'महाभारत, मौसल पर्व'),
 'nandi':(2,{'keep_s':[3.82,99],'text':'महादेव ने एक दिन नंदी को बुलाया।'},[("P(2, 'दक्षिण भारत की लोक कथा')","P(2, 'नंदी को बुलाया')"),("'A folk tale told in South India at Pongal. One day '","'One day '"),(", 'महीने में एक बार खाएँ', 2.8)",")")],'पोंगल की लोक कथा'),
}
# pictures: figures arrive in step with the shorter source line, and no story or closing picture stands empty (drop-point review, 30 Dec)
PIC={
 'vastu':[('<Trident s={2.0} />','<Trident s={1.75} />')],
 'jalandhar':[("<g opacity={1 - 0.7 * k(3.2, 3.9)} transform={`translate(860 ${FLOOR}) rotate(${70 * k(3.2, 3.9)})`}>","<Lie x={1060} y={1385} s={0.72} o={k(3.3, 3.9)}><Jal /></Lie><g opacity={1 - k(3.2, 3.8)} transform={`translate(860 ${FLOOR}) rotate(${-14 * k(3.2, 3.8)})`}>")],
 'narad-shrap':[("P(11, 'मेरी ग़लती क्या थी?')","P(11, 'नाम लेने जा रहा था')"),('text="मेरी ग़लती क्या थी?"','text="नाम लेने जा रहा था"')],
 'lakshman-neend':[("<g opacity={k(2.6, 3.4)} transform={`translate(0 ${-60 * (1 - k(2.6, 3.6))})`}>","<g opacity={k(1.9, 2.6)} transform={`translate(0 ${-60 * (1 - k(1.9, 2.8))})`}>")],
 'kuber':[("<LingaBig x={700} s={1.7} glow={1} /><g transform=\"translate(250 1400)\"><Diya t={t} s={3} /></g></g>","<LingaBig x={800} s={1.45} glow={1} /><At x={210} s={1.15}><Guni folded={1} /></At><g transform=\"translate(480 1400)\"><Diya t={t} s={2.4} /></g></g>")],
 'yaduvansh':[("x={x + 60 * (1 - k(2.4, 3.4))} s={s} o={k(2.2 + i * 0.3, 2.8 + i * 0.3)}","x={x + 60 * (1 - k(0.3, 1.6))} s={s} o={k(0.1 + i * 0.3, 0.6 + i * 0.3)}"),
   ("<g transform={`translate(0 ${FLOOR - 40}) scale(1 ${Math.max(0.02","<At x={780} s={1.2} o={k(1.8, 2.6)} flip><Krishna /></At><g transform={`translate(0 ${FLOOR - 40}) scale(1 ${Math.max(0.02")],
 'nandi':[("<g transform=\"translate(540 760) scale(2.4)\"><Cal top=\"महीना\" num=\"1\" /></g><g opacity={k(1.4, 1.9)}><Tho x={540} y={1330} s={1.35} /></g>","<Bl x={775} s={0.95} t={t} flip /><g transform=\"translate(225 690) scale(1.55)\"><Cal top=\"महीना\" num=\"1\" /></g><g opacity={k(1.4, 1.9)}><Tho x={250} y={1340} s={0.95} /></g>"),
   ("<g opacity={k(2.6, 3.2)}><Bl x={820} s={0.85} t={t} flip walk={1 - k(3, 4)} /></g>","<g opacity={k(0.5, 1)}><Bl x={820} s={0.85} t={t} flip walk={1 - k(1.2, 2)} /></g>")]}
def cta():
    d=E+CTA;os.makedirs(d+'/audio',exist_ok=True);b=E+'yt-kuber/audio/';T=json.load(open(b+'timing.json'));l=T['lines'][-1];x=R.load(b+'voice.wav');sr=R.SR
    y=x[int((l['start']+2.57)*sr):int(l['end']*sr)].copy();f=int(.012*sr);y[:f]*=np.linspace(0,1,f);y=np.concatenate([y,np.zeros(int(.1*sr),np.float32)]);R.save(d+'/audio/voice.wav',y)
    n=round(len(y)/sr-.1,3);json.dump({'total_s':n,'voice':T['voice'],'lines':[{'i':0,'start':0.0,'end':n,'words':7,'text':'युग योगी को फ़ॉलो और सब्सक्राइब कीजिए।'}],'note':'cut from yt-kuber line 24, no new voice request'},open(d+'/audio/timing.json','w'),ensure_ascii=False,indent=1);print('cta',n)
def src_beats(txt):
    st=txt.split('\n// story\n',1)[1];a=st.index("  return [\n")+11;b=st[a:st.index("\n  ];\n};",a)].split('\n');i=st.index("const scenes = [\n")+17;return b,st[i:st.index('\n];\n',i)].split('\n')
def make(e,kind):
    base=json.load(open(f'{E}yt-{e}/audio/timing.json'));N=len(base['lines']);old=json.load(open(f'{E}reel-{e}/recut.json'))
    lines=[l for l in (range(N-1) if kind=='yt' else [s['line'] for s in old['seq']][:-1]) if l!=MID[e]]
    if kind=='reel': lines=[l for l in lines if l not in OUT.get(e,[])]+ADD.get(e,[])
    lines=[REELSWAP.get(e,{}).get(l,l) if kind=='reel' else l for l in lines];lines=sorted({l for l in lines if l!=DROP.get(e)})
    seq=[]
    for l in lines:
        s={'line':l}
        if e in LES and l==LES[e][0]: s.update({'keep_s':[0,LES[e][1]],'text':LES[e][2]})
        if e in SRC and l==SRC[e][0]: s.update(SRC[e][1])
        seq.append(s)
    seq.append({'insert':0,'scene':N-1})
    y=old['comp']['base'];new=(y if kind=='yt' else old['comp']['new'])+'2';ep=f'{E}{kind}-{e}-v2';os.makedirs(ep,exist_ok=True)
    keep=[s.get('scene',s.get('line')) for s in seq];src=open(P+y+'.jsx').read();txt=C.cut_comp(src,keep,y,new);B,S=src_beats(txt);n=len(keep);rep=[]
    pill='सब्सक्राइब कीजिए' if kind=='yt' else 'फ़ॉलो कीजिए'
    rep.append([B[-1].strip(),"{t: L[%d], e: DUR + 1, pills: [['%s', L[%d] + 0.1]], cap: ['', {k: 'Follow and subscribe'}, ' to YugYogii.']},"%(n-1,pill,n-1)])
    rep.append(['\n'+S[-1]+'\n];','\n];'])
    m=re.search(r", options: \[.*?\]\}\);",txt);rep.append([m[0],', hold: true});'])
    m=re.search(r"\[L\[%d\], \.\.\.\w+\]\];"%(n-1),txt)
    if m: rep.append([', '+m[0],'];'])
    for a,b in LESX.get(e,[]): rep.append([a,b])
    for a,b in PIC.get(e,[]):
        w=re.match(r'P\((\d+),',a)   # pill edits name the original line
        rep.append([a.replace(w[0],'P(%d,'%keep.index(int(w[1])),1),b.replace(w[0],'P(%d,'%keep.index(int(w[1])),1)] if w else [a,b])
    if e in SRC and SRC[e][0] in lines:
        k=lines.index(SRC[e][0]);b=lines.index(5) if e=='narad-shrap' else k
        for a,z in SRC[e][2]: rep.append([a.replace('P(%d,'%SRC[e][0],'P(%d,'%k),z.replace('P(%d,'%SRC[e][0],'P(%d,'%k)])
        rep.append([f"voice: '{new}'",f"voice: '{new}', bubble: {{line: {b}, text: '{SRC[e][3]}', y: 300{f', to: {k+1}' if e=='nandi' else ''}}}"])
    if kind=='reel' and e=='narad-shrap':   # line 6 isn't in the reel: the source card goes on the line before the curse
        k=lines.index(5);rep.append([f"voice: '{new}'",f"voice: '{new}', bubble: {{line: {k}, text: '{SRC[e][3]}', y: 300}}"])
    grp='source shown on screen, not spoken' if e in SRC else 'source spoken'
    spec={'base':f'yt-{e}','inserts':CTA,'gap_s':.45 if kind=='yt' else .35,'why':"Sid 30 Dec 2026 'Yes, start': one short closing line, no share asks, the viewer question only in the first comment; "+grp,'source_group':'B on screen' if e in SRC else 'A spoken',
      'seq':seq,'comp':{'base':y,'new':new,'replace':rep},'lines_json':{'platforms':'YouTube' if kind=='yt' else 'Instagram + Facebook','comp':new,'slot_proposed':old['lines_json']['slot_proposed'],'options':[],'status':'V2, not queued'}}
    json.dump(spec,open(ep+'/recut.json','w'),ensure_ascii=False,indent=1)
    r=subprocess.run([sys.executable,P+'reel_cut.py',ep],capture_output=True,text=True)
    if r.returncode: print(r.stdout[-300:],r.stderr[-1500:]);sys.exit(ep)
    j=open(P+new+'.jsx').read()
    if kind=='yt': open(P+new+'.jsx','w').write(j.replace('// Reel cut of','// Second cut of',1))
    T=json.load(open(ep+'/audio/timing.json'));L=T['lines'];o=json.load(open(f'{E}{kind}-{e}/audio/timing.json'))
    print(f"{kind}-{e}-v2 {o['total_s']+1.6:.1f} -> {T['total_s']+1.6:.1f}s lines {len(L)} last story line: {L[-2]['text'][-60:]} | cta {L[-1]['end']-L[-1]['start']:.2f}s tempo {L[-1]['tempo']}")
def kit(e):
    import shutil
    cap=dict(re.findall(r'## reel-([\w-]+),.*?```\n(.*?)\n```',open(H+'teams/yugyogii/drafts/2026-12-29-one-ask-captions.md').read(),re.S))
    d=f'{E}yt-{e}-v2/';t=open(f'{E}yt-{e}/yt.json').read().replace(f'yt-{e}-puppet',f'yt-{e}-v2-puppet')
    if e not in LES: assert 'अंत की सीख' in t,e;t=re.sub(r' ?अंत की सीख चैनल की अपनी राय है।','',t)
    json.loads(t);open(d+'yt.json','w').write(t)
    o,d=f'{E}reel-{e}/',f'{E}reel-{e}-v2/';m=json.load(open(o+'meta.json'));old=m['ig_caption']
    for k in ('video','cover'): m[k]=m[k].replace(f'reel-{e}-puppet',f'reel-{e}-v2-puppet')
    m['ig_caption']=cap.get(e,old);json.dump(m,open(d+'meta.json','w'),ensure_ascii=False,indent=1)
    T=json.load(open(d+'audio/timing.json'));q=open(o+'PUBLISH_PACK.md').read().replace(old,m['ig_caption']).replace(f'reel-{e}-puppet',f'reel-{e}-v2-puppet').replace(f'yt-{e})',f'yt-{e})')
    q=re.sub(r'reel_cut.py: [\d.]+ s',f"reel_cut.py: {T['total_s']+1.6:.1f} s, second cut",q);q=re.sub(r'\nOn-screen options at the end:.*','\nNo options card at the end any more: the numbered question is only in the captions and the first comment (Sid 30 Dec 2026, \"Yes, start\").',q)
    q=re.sub(r' Label: *$','',q,flags=re.M)
    q=q.replace("NOT QUEUED.","NOT QUEUED. Second version, 30 Dec 2026: one short closing line, no share asks in the video"+(", source shown on screen instead of spoken." if e in SRC else ", source spoken."),1)
    open(d+'PUBLISH_PACK.md','w').write(q)
    for k in ('yt','reel'):
        r=json.load(open(f'{E}{k}-{e}-v2/recut.json'));open(f'{E}{k}-{e}-v2/puppet.txt','w').write(r['comp']['new']+'\n')
if __name__=='__main__':
    cta()
    for e in (sys.argv[1:] or MID):
        for k in ('yt','reel'): make(e,k)
        kit(e)
