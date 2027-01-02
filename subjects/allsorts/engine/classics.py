# Sounds built on the parts that old analog synths are known for: locked waves, a third wave, tempered filters, folding and age.
# presets.py reads this after library.py, so every short name from there works here. Original sounds, named for what they are like.
def three(w='Saw',w2='Saw',w3='Saw',c=.8,s3=-12,det=6,**k): return cl(w,w2,.5,**{**dict(c_w3=w3,c_l3=c,c_semi3=s3,c_det=det),**k})
def lock(w='Saw',w2='Saw',semi=7,mix=.85,**k): return cl(w,w2,mix,**{**dict(c_sync='On',c_semi=semi,c_det=0),**k})
def flt(kind,cut,res=.1,env=0,fd=.3,fs=0,**k): return {**dict(ftype=kind,cut=cut,res=res),**(dict(fenv=env,fd=fd,fs=fs) if env else {}),**k}
GL,GH,ST,AC,CO='Growl low','Growl high','Steep low','Acid low','Comb'
LD=dict(mode='One note, smooth',glide=.06,l1_rate=5.4,l1_fade=.8,rv_mix=.15,dl_mix=.18); W1V=('w1','all','fine',.06)
def M_(g={},**k): return {**LD,**g,**k}

# ---- Bass
S('Bass/Three waves','Big three wave bass','Three saws an octave apart. The one everybody wants.',[three(oct=-1,age=.3,**lp(210,.25,.34,.4,.12,1),fdrv=.3,**E(.001,.9,.7,.1))],B(),chord=LOW)
S('Bass/Three waves','Slow funk bass','Round, with a lazy "wow". Leave gaps.',[three('Square','Saw','Triangle',.9,-12,5,oct=-1,age=.3,**lp(170,.45,.3,.55,0,1),**E(.002,1.2,.6,.09))],B(glide=.04),chord=LOW)
S('Bass/Three waves','Wooden floor bass','Short and dry, like stepping on old boards.',[three('Triangle','Square','Triangle',.7,-12,3,c_pw=.35,age=.25,**lp(420,.2,.25,.12,0,1),**E(.001,.4,.15,.07))],B(),chord=LOW)
S('Bass/Three waves','Heavy pedals','Very low and steady. Play with your left hand.',[three(s3=-24,c=.9,det=8,oct=-1,age=.35,**lp(330,.12,0,.3,0,1),fdrv=.45,**E(.01,1,.95,.3))],B(eq_lo=2),chord=LOW)
S('Bass/Three waves','Fifth in the basement','Two notes from one key, with a floor under them.',[three('Saw','Saw','Square',.8,-12,5,c_semi=7,oct=-1,age=.25,**lp(480,.25,.2,.3,.1,1),**E(.002,.8,.6,.1))],B(drive=.15),chord=LOW)
S('Bass/Squelching','Rubber squelch','Thin, wet and bouncy. Slide Brightness as you play.',[cl('Saw',oct=-1,**flt(AC,230,.86,.42,.22,0),fdrv=.25,**E(.001,.5,.5,.05))],{**LEG,'glide':.05,'drive':.25,'rv_mix':.04,'dl_mix':.1},[('vel','all','fenv',.12)],LOW)
S('Bass/Squelching','Hollow squelch','The same idea with a square wave. Darker and rounder.',[cl('Square',oct=-1,**flt(AC,300,.9,.36,.3,0),fdrv=.2,**E(.001,.6,.4,.05))],{**LEG,'glide':.05,'drive':.2,'rv_mix':.04,'dl_mix':.12,'dl_div':'1/8 dotted'},[('vel','all','fenv',.12)],LOW)
S('Bass/Squelching','Melting squelch','Driven until it drips.',[cl('Saw',oct=-1,**flt(AC,260,.95,.5,.35,0),fdrv=.7,**E(.001,.8,.6,.06))],{**LEG,'glide':.07,'drive':.6,'rv_mix':.05},[('vel','all','cut',.12)],LOW)
S('Bass/Squelching','Tiny squelch','Short dots of sound. Good for fast patterns.',[cl('Saw',**flt(AC,380,.8,.4,.1,0),**E(.001,.14,0,.04))],B(dl_mix=.14,dl_div='1/16'),[('vel','all','fenv',.2)],LOW)
S('Bass/Growling','Snarling bass','Turn the mod wheel up and it bares its teeth.',[cl('Saw','Square',.45,oct=-1,c_det=5,c_sub=.3,**flt(GL,380,.72,.24,.35,.15),fdrv=.4,**E(.001,.8,.8,.08))],B(),[('wheel',0,'cut',.3)],LOW)
S('Bass/Growling','Rusty gate bass','Scrapes open on every note.',[cl('Saw',oct=-1,c_sub=.35,hpf=40,**flt(GL,260,.92,.45,.5,0),fdrv=.6,**E(.002,1,.5,.1))],B(drive=.2),chord=LOW)
S('Bass/Growling','Shaken bass','Two waves fighting inside one note.',[cl('Saw','Saw',0,c_xm=.34,c_semi=-12,c_det=0,c_sub=.5,oct=-1,**lp(900,.2,.25,.3,.1,1),**E(.001,.8,.7,.08))],B(drive=.12),[('fenv',0,'c_xm',.3)],LOW)
S('Bass/Deep','Clean deep bass','Nothing but the bottom, cut very sharply.',[cl('Square','Saw',.4,oct=-1,c_det=3,c_sub=.5,**flt(ST,210,.25,.12,.3,.3),**E(.002,1,.85,.1))],B(),chord=LOW)
S('Bass/Short and bouncy','Folded bass','A plain wave bent over itself, then let go.',[cl('Sine',c_fold=.16,c_sub=.35,oct=-1,**E(.001,.6,.2,.08),fd=.16,fs=0)],B(),[('fenv',0,'c_fold',.5),('vel',0,'c_fold',.12)],LOW)
S('Bass/Short and bouncy','Locked slap bass','A snap at the front from two locked waves.',[lock(semi=2,mix=.75,oct=-1,c_sub=.4,**lp(2400,.15),fd=.09,fs=0,**E(.001,.5,.25,.07))],B(),[('fenv',0,'c_semi',.35)],LOW)

# ---- Leads
S('Leads/Locked waves','Locked and screaming','Two waves tied together. Hit keys hard.',[lock(semi=3,**lp(8500,.1),fa=.001,fd=.8,fs=.08,velo=.4,**E(.002,1,.9,.15))],M_(drive=.25),[('fenv',0,'c_semi',.38),('wheel',0,'c_semi',.3),W1V],ONE)
S('Leads/Locked waves','Wheel scream','Push the mod wheel. The note stays, the scream moves.',[lock(semi=5,**lp(7500,.1),**E(.003,1,.9,.15)),cl('Saw',oct=-1,level=.35,**lp(2500,.1),**E(.003,1,.9,.15))],M_(drive=.3),[('wheel',0,'c_semi',.38),W1V],ONE)
S('Leads/Locked waves','Hollow locked lead','Like a clarinet made of wire.',[lock('Square','Square',12,.9,c_pw=.4,**lp(5200,.15),fa=.06,fd=1,fs=.3,**E(.01,1,.9,.15))],M_(),[('fenv',0,'c_semi',.12),W1V],ONE)
S('Leads/Locked waves','Slow tearing lead','Opens over two seconds. Hold long notes.',[lock(semi=-2,**lp(9000,.12),fa=2,fd=2,fs=.8,**E(.02,1,1,.3)),lock(semi=-2,fine=7,level=.6,**lp(9000,.12),fa=2.6,fd=2,fs=.8,**E(.02,1,1,.3))],M_(drive=.3),[('fenv',0,'c_semi',.5),('fenv',1,'c_semi',.5),W1V],ONE)
S('Leads/Locked waves','Random tearing','Every note tears in a new place.',[lock(semi=8,**lp(7000,.15),fa=.001,fd=.5,fs=.2,**E(.002,1,.85,.12))],M_(dl_mix=.25),[('rand',0,'c_semi',.3),('fenv',0,'c_semi',.15),W1V],ONE)
S('Leads/Locked waves','Wobbling lock','A wobble rides up and down the overtones.',[lock(semi=9,**lp(6500,.1),**E(.005,1,1,.15))],M_(l2_rate=1.6),[('w2',0,'c_semi',.16),W1V],ONE)
S('Leads/Three waves','Fat solo','Three saws and a warm filter. Slide between keys.',[three(s3=-12,age=.3,**lp(1700,.3,.25,.6,.35,1),fdrv=.35,**E(.004,1,.9,.15))],M_(),[W1V],ONE)
S('Leads/Three waves','Seventies solo','Nasal and proud, with a slow vibrato.',[three('Square','Saw','Square',.55,-12,7,c_pw=.3,age=.35,**lp(1300,.42,.2,.5,.4,1),**E(.006,1,.9,.14))],M_(l1_rate=5.8,dl_mix=.25),[W1V],ONE)
S('Leads/Three waves','Whistling top','Almost only the edge of the filter is left.',[three('Triangle','Triangle','Sine',.4,-12,3,age=.2,**lp(700,.86,0,.3,0,1),ftrk=1,**E(.03,1,.95,.2))],M_(rv_mix=.3),[W1V],[72])
S('Leads/Three waves','Three part lead','One finger plays a whole chord.',[three('Saw','Saw','Saw',.9,-5,5,c_semi=4,age=.25,**lp(3200,.12,.15,.5,.4,1),**E(.004,1,.9,.16))],M_(glide=.03),[W1V],ONE)
S('Leads/Wild','Screaming filter','The filter sings louder than the wave.',[cl('Saw','Square',.4,c_det=6,hpf=150,**flt(GL,900,.97,.3,.7,.3),ftrk=.6,fdrv=.3,**E(.003,1,.9,.14))],M_(drive=.2),[('wheel',0,'cut',.3),W1V],ONE)
S('Leads/Wild','Barbed wire','Two saws shaking each other to bits.',[cl('Saw','Saw',0,c_xm=.45,c_semi=7,c_det=3,**lp(4500,.15),**E(.002,1,.9,.12))],M_(drive=.3),[('wheel',0,'c_xm',.35),W1V],ONE)
S('Leads/Wild','Folded flute of steel','Blow harder with key pressure or the mod wheel.',[cl('Triangle',c_fold=.34,**lp(6000,.05),**E(.04,1,.95,.18))],M_(rv_mix=.25),[('wheel',0,'c_fold',.4),('press',0,'c_fold',.4),('w1',0,'c_fold',.05),W1V],ONE)
S('Leads/Hollow and reedy','Thin reed of wire','The bottom is gone, so it sits on top of anything.',[cl('Square','Square',.4,c_pw=.16,c_det=5,hpf=520,**lp(4200,.2),**E(.006,1,.9,.12))],M_(),[W1V],ONE)
S('Leads/Smooth','Old friend lead','Soft, a bit out of tune, and very patient.',[cl('Triangle','Saw',.3,c_det=6,age=.5,**lp(1500,.15,.1,.8,.5,1),**E(.03,1,.9,.25))],M_(rv_mix=.28),[W1V],ONE)

# ---- Brass and strings
AG=dict(age=.35)
S('Strings and wind/Synth brass','Big synth brass','Stab chords with both hands.',[cl('Saw','Saw',.5,c_det=7,**AG,**lp(480,.14,.42,.5,.45,1),fa=.05,**E(.02,1,.9,.16)),cl('Saw',fine=-6,level=.55,**AG,**lp(420,.14,.4,.6,.4,1),fa=.07,**E(.03,1,.9,.16))],dict(ch_amt=.3,rv_mix=.2),[('vel','all','cut',.14)])
S('Strings and wind/Synth brass','Slow golden brass','Swells like a sunrise. Press keys after they are down for more.',[cl('Saw','Saw',.5,c_det=9,**AG,**lp(360,.2,.36,1.5,.7,1),fa=.6,hpf=70,**E(.25,1,.95,.7)),cl('Saw','Square',.4,c_det=5,c_pw=.35,fine=8,level=.7,**AG,**lp(420,.2,.34,1.5,.7,1),fa=.9,hpf=90,**E(.4,1,.95,.8))],dict(rv_mix=.4,rv_size=.75,l1_rate=5.2,l1_fade=1.2),[('press','all','cut',.3),('w1','all','fine',.04)])
S('Strings and wind/Synth brass','Soft film brass','Dark, wide and far away.',[cl('Saw',c_uni=3,c_spr=10,**AG,**lp(420,.1,.25,1,.6,1),fa=.25,**E(.14,1,.95,.6)),cl('Saw',oct=-1,level=.5,**AG,**lp(300,.1,.22,1,.6,1),fa=.3,**E(.18,1,.95,.6))],dict(rv_mix=.45,rv_size=.8))
S('Strings and wind/Synth brass','Punchy little brass','Short and proud. Great for jumps.',[cl('Saw','Square',.35,c_det=5,c_pw=.4,**AG,**lp(600,.25,.4,.18,.15,1),fa=.012,**E(.006,.35,.4,.09))],dict(rv_mix=.14),[('vel','all','cut',.16)])
S('Strings and wind/Synth brass','Five part fanfare','A parade in a big square.',[three('Saw','Saw','Saw',.7,-12,8,c_semi=7,**AG,**lp(650,.12,.38,.7,.45,1),fa=.04,**E(.02,1,.9,.2)),cl('Saw',oct=1,level=.3,**AG,**lp(900,.1,.35,.6,.4,1),fa=.05,**E(.03,1,.9,.2))],dict(rv_mix=.3,rv_size=.65))
S('Strings and wind/Synth strings','Silver strings','Thin and shimmering, like strings on an old record.',[cl('Saw','Saw',.5,c_det=8,**AG,hpf=420,**flt(ST,6500,.05),**E(.35,1,.95,.9)),cl('Saw',oct=1,level=.4,**AG,hpf=700,**flt(ST,8000,.05),**E(.5,1,.95,.9))],dict(ch_amt=.6,ch_rate=.5,rv_mix=.32))
S('Strings and wind/Synth strings','Pulsing strings','The waves breathe in and out on their own.',[cl('Square','Square',.5,c_pw=.5,c_det=6,**AG,hpf=180,**lp(3200,.08),**E(.3,1,.95,.8)),cl('Saw',level=.4,oct=-1,**AG,**lp(1200,.08),**E(.35,1,.95,.8))],dict(l2_rate=.45,l2_sh='Triangle',ch_amt=.45,rv_mix=.3),[('w2',0,'c_pw',.32)])
S('Strings and wind/Synth strings','Winter strings','Cold, high and lonely.',[cl('Saw',c_uni=5,c_spr=14,**AG,hpf=600,**flt(ST,5000,.2),**E(.8,1,.9,1.6))],dict(rv_mix=.5,rv_size=.85,l1_rate=5,l1_fade=1.5),[('w1','all','fine',.04)])
S('Strings and wind/Synth strings','Warm low strings','Cellos that never existed.',[cl('Saw','Saw',.5,c_det=7,oct=-1,**AG,**flt(ST,1500,.1,.08,1,.6),fa=.5,**E(.25,1,.95,.7)),cl('Square',c_pw=.4,level=.35,oct=-1,**AG,**flt(ST,900,.1),**E(.3,1,.95,.7))],dict(ch_amt=.35,rv_mix=.25))

# ---- Pads
S('Pads/Old and drifting','Warped wooden cabinet','An old synth that was never tuned.',[three('Saw','Triangle','Square',.5,-12,6,age=.95,**lp(1100,.15,.1,2,.5,1),fa=.8,**E(.5,1,.95,1.4))],dict(rv_mix=.3,ch_amt=.2))
S('Pads/Old and drifting','Dusty velvet','Soft and low. Good under talking.',[cl('Saw','Square',.45,c_det=8,c_pw=.42,age=.6,**lp(620,.1,.08,2,.5,1),fa=1.2,**E(.8,1,.95,1.8)),cl('Triangle',oct=-1,level=.4,age=.5,**E(.7,1,.95,1.8))],dict(rv_mix=.35,rv_tone=.3))
S('Pads/Old and drifting','Blade of light','Huge, slow and a bit sad. Play wide chords.',[cl('Saw','Saw',.5,c_det=10,age=.45,hpf=60,**lp(520,.24,.3,2.5,.5,1),fa=1,**E(.5,1,.95,2.2)),cl('Saw','Square',.5,c_det=7,c_pw=.3,fine=-7,age=.45,level=.75,hpf=140,**lp(700,.3,.26,3,.45,1),fa=1.5,**E(.8,1,.95,2.4))],dict(rv_mix=.6,rv_size=.95,l1_rate=4.8,l1_fade=1.5),[('press','all','cut',.3),('w1','all','fine',.05)])
S('Pads/Old and drifting','Two synths in love','Left and right never quite agree.',[cl('Saw','Saw',.5,c_det=6,age=.7,pan=-.75,**lp(1400,.12),**E(.5,1,.95,1.3)),cl('Saw','Saw',.5,c_det=7,age=.7,pan=.75,**lp(1500,.12),**E(.6,1,.95,1.3))],dict(rv_mix=.3))
S('Pads/Old and drifting','Clean glassy pad','Everything above the line is gone, and nothing else changed.',[cl('Saw','Square',.5,c_det=5,c_uni=3,c_spr=9,age=.2,**flt(ST,2400,.35),**E(.5,1,.95,1.2))],dict(ch_amt=.5,ch_rate=.35,rv_mix=.3))
S('Pads/Moving','Folding sheets','A wave that keeps bending and unbending.',[cl('Sine',c_fold=.3,age=.3,**lp(4500,.05),**E(.7,1,.95,1.5)),cl('Triangle',oct=-1,c_fold=.2,level=.5,age=.3,**lp(2500,.05),**E(.8,1,.95,1.5))],dict(l2_rate=.16,l3_rate=.11,rv_mix=.4,ch_amt=.3),[('w2',0,'c_fold',.25),('w3',1,'c_fold',.25)])
S('Pads/Moving','Slow lock','The overtones climb a staircase while the chord stays.',[lock(semi=6,mix=.9,**lp(3800,.1),**E(.6,1,.95,1.3)),cl('Triangle',oct=-1,level=.5,**E(.6,1,.95,1.3))],dict(l2_rate=.13,l2_sh='Triangle',ch_amt=.5,rv_mix=.38),[('w2',0,'c_semi',.2)])
S('Pads/Airy','Combed wind','Breath blown across a row of tubes.',[air(261.6,level=1,ftype=CO,res=.9,ftrk=1,**E(.8,1,.95,1.6)),cl('Triangle',level=.14,**E(1,1,.95,1.6))],dict(rv_mix=.45,rv_size=.75))
S('Pads/Dark','Growling fog','Something large is turning over in its sleep.',[cl('Saw',oct=-1,c_uni=3,c_spr=14,age=.5,**flt(GL,260,.85),fdrv=.4,**E(1.2,1,.95,2)),cl('Sine',oct=-1,level=.4,**E(1,1,.95,2))],dict(l2_rate=.1,l2_sh='Random glide',rv_mix=.45,rv_size=.9),[('w2',0,'cut',.2)])

# ---- Plucks, stabs and keys
S('Plucks and stabs/Short plucks','Zipper pluck','Two locked waves, closed in a flash.',[lock(semi=8,**lp(6000,.1),fd=.12,fs=0,**E(.001,.35,0,.12))],dict(dl_mix=.22,rv_mix=.18),[('fenv',0,'c_semi',.3)])
S('Plucks and stabs/Short plucks','Bent pluck','Bright for a blink, then pure.',[cl('Sine',c_fold=.05,fd=.16,fs=0,**E(.001,.7,0,.25))],dict(dl_mix=.25,rv_mix=.25),[('fenv',0,'c_fold',.55),('vel',0,'c_fold',.15)])
S('Plucks and stabs/Short plucks','Wood and wire','A gate that closes with the sound, like a hand on a drum.',[cl('Triangle',c_fold=.3,ftype=SL,cut=180,res=.05,fenv=0,**E(.001,.45,0,.3))],dict(rv_mix=.22,dl_mix=.12),[('aenv',0,'cut',.62)])
S('Plucks and stabs/Chord stabs','Brassy house stab','Short, loud and a little rude.',[three('Saw','Saw','Saw',.7,-12,8,c_uni=1,age=.2,**lp(900,.2,.4,.2,0,1),fdrv=.3,**E(.001,.35,.1,.12))],dict(rv_mix=.18,dl_mix=.14,dl_div='1/8 dotted'))
S('Plucks and stabs/Plucks that ring','Tuned tube','A click sent round a tube until it sings.',[air(261.6,level=1,ftype=CO,res=.985,ftrk=1,a=.001,d=.03,s=0,r=2.2) | dict(d=3,s=0,c_noise=.5)],dict(rv_mix=.3,rv_size=.55))
S('Keys/Electric pianos','Worn stage keys','Simple waves with an old filter. Warm and sleepy.',[cl('Triangle','Square',.3,c_pw=.35,c_det=3,age=.35,velo=.7,**lp(700,.15,.25,.8,0,1),**E(.002,2.6,.1,.25))],dict(ch_amt=.3,rv_mix=.18),[('vel','all','cut',.2)])
S('Keys/Plucked keys','Bright wire keys','Thin, quick and cheerful.',[cl('Saw','Square',.5,c_pw=.2,c_det=4,hpf=260,**flt(ST,3600,.15,.2,.5,.1),**E(.001,1.4,.1,.12))],dict(ch_amt=.35,rv_mix=.14))

# ---- Strange and effects
RG=lambda st,**k: cl("Sine","Sine",.5,**{**dict(c_ring=1,c_semi=st,c_det=0),**k})
S('Strange/Clashing','Radio between stations','Turn B half steps on Layer 1 to search.',[cl('Saw','Sine',.5,c_ring=.9,c_semi=6,c_det=31,c_noise=.05,hpf=300,**lp(3000,.3),**E(.05,1,.95,.4))],dict(l2_rate=.3,l2_sh='Random glide',rv_mix=.2,crush=.15),[('w2',0,'c_det',.5)],ONE)
S('Strange/Clashing','Iron fence','Hit it with a stick.',[RG(10,c_det=23,**E(.001,1.6,0,.8)),RG(17,c_det=11,level=.5,**E(.001,.8,0,.6))],dict(rv_mix=.3,rv_size=.5))
S('Strange/Machines','Robot lullaby','Two tones multiplied, so they never quite fit.',[RG(7,c_det=8,**lp(4000,.05),**E(.02,1,.8,.4))],dict(l1_rate=4.5,dl_mix=.25,rv_mix=.25),[('w1',0,'c_semi',.02)])
S('Strange/Machines','Faulty transformer','Hums, buzzes and now and then jumps.',[cl('Saw','Square',.4,c_xm=.3,c_semi=-12,c_det=14,oct=-1,**flt(GL,900,.6),**E(.1,1,.95,.3))],dict(l2_sh='Random steps',l2_rate=5,drive=.35,rv_mix=.12),[('w2',0,'c_xm',.22)],LOW)
S('Strange/Creatures','Swamp frog','Hold one key. It answers.',[cl('Square',oct=-1,**flt(AC,300,.97),fdrv=.4,**E(.01,1,.9,.1))],dict(l2_rate=5.5,l2_sh='Ramp',l3_sh='Random steps',l3_rate=1.4,rv_mix=.2),[('w2',0,'cut',.34),('w2',0,'level',.2),('w3',0,'cut',.15)],ONE)
S('Strange/Space','Signal from far away','Random notes inside one long note.',[cl('Sine','Sine',0,c_xm=.3,c_semi=12,**lp(5000,.1),**E(.05,1,.95,.8))],dict(l2_sh='Random steps',l2_rate=7,dl_mix=.45,dl_fb=.6,rv_mix=.4),[('w2',0,'semi',.5),('w2',0,'c_xm',.12)],ONE)
S('Sound effects/Lasers and zaps','Tearing laser','Two locked waves falling down the stairs.',[lock(semi=12,**lp(9000,.15),fd=.28,fs=0,**E(.001,.4,0,.1))],dict(rv_mix=.2,dl_mix=.2),[('fenv',0,'c_semi',.5),('fenv',0,'semi',.5)],ONE)
S('Sound effects/Alarms and signals','Spaceship on fire','Get out.',[cl('Saw','Square',0,c_xm=.25,c_semi=5,**flt(GL,1800,.6),**E(.01,1,1,.1))],dict(l2_sh='Ramp',l2_rate=1.5,drive=.3,rv_mix=.25,dl_mix=.15),[('w2',0,'semi',-.3),('w2',0,'c_xm',.1)],ONE)
S('Start from scratch','Three plain waves','Classic with all three waves on. Open "More for Classic".',[three(det=5,s=1,a=.003,r=.15)],dict(rv_mix=.05))
S('Start from scratch','Two locked waves','Turn B half steps and listen.',[lock(semi=10,mix=1,s=1,a=.003,r=.15)],dict(rv_mix=.05))
