"""Listens for clicks: when notes start, stop, get cut off for a new one, or a sound is changed while ringing."""
from host import *
sine=dict(eng='Classic',c_w1='Sine',c_mix=0,ftype='Off',s=1,a=.004,r=.05,velo=0); s=Synth(); D=dict(rv_mix=0)
def rough(x): return abs(np.diff(x[:,0],3)).max()  # a smooth tone has almost none; a click has a lot
def go(name,f,g={},p=sine):
    s.patch([p],{**D,**g}); base=None; s.on(60); x=s.run(.3); base=rough(x[8000:]); o=f(); print('%-46s %5.1f times a steady tone'%(name,rough(o)/base)); S.s_quiet(); s.run(.2)
go('steady tone',lambda:s.run(.3)); go('letting go (50 ms fade)',lambda:(s.off(60),s.run(.3))[1]); go('second note on top',lambda:(s.on(64),s.run(.3))[1])
go('20 notes when 16 fit (oldest cut off)',lambda:([s.on(61+i) for i in range(20)],s.run(.3))[1]); go('same key again and again',lambda:np.concatenate([(s.on(60),s.run(.05))[1] for _ in range(8)]))
go('one-note play, jumping between keys',lambda:np.concatenate([(s.on(60+i*5%13),s.run(.06))[1] for i in range(8)]),dict(mode='One note')); go('one-note smooth',lambda:np.concatenate([(s.on(60+i*5%13),s.run(.06))[1] for i in range(8)]),dict(mode='One note, smooth'))
go('pitch wheel yanked',lambda:np.concatenate([(S.s_bend(b),s.run(.06))[1] for b in(1,-1,0)])); go('volume knob yanked',lambda:np.concatenate([(setp('level',v,0),s.run(.06))[1] for v in(.2,1,.5)]))
go('for scale: a hard cut, the worst click there is',lambda:np.r_[s.run(.1),np.zeros((4000,2))])
# no note may get stuck when the arpeggiator is switched while keys are down
def stuck(name,f): s.patch([sine],D); f(); s.run(1); print(name.ljust(46),'silent' if S.s_voices()==0 else 'STUCK'); S.s_quiet(); s.run(.1)
stuck('hold, arpeggiator on, let go',lambda:(s.on(60),s.run(.1),setp('ar_on',1),s.run(.3),s.off(60)))
stuck('arpeggiator, hold, off, let go',lambda:(setp('ar_on',1),s.run(.1),s.on(60),s.run(.3),setp('ar_on',0),s.run(.1),s.off(60)))
stuck('pedal, let go, pedal up',lambda:(S.s_pedal(1),s.on(60),s.off(60),s.run(.2),S.s_pedal(0)))
stuck('one note with pedal',lambda:(setp('mode',1),s.run(.05),S.s_pedal(1),s.on(60),s.on(64),s.off(60),s.off(64),s.run(.2),S.s_pedal(0)))
stuck('24 notes at once, let go',lambda:([s.on(40+i) for i in range(24)],s.run(.2),[s.off(40+i) for i in range(24)]))
