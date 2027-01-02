#!/usr/bin/env python3
"""Ready-made sounds. Run after build.sh: plays each one, evens out the loudness, writes web/presets.js."""
import sys,os,json,math; H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H+'/../tests')
import numpy as np
C,F,W,GR,HA,PH,V,KY='Classic','FM','Wavetable','Grains','Harmonics','Physical','Voice','Keys'
WL,SL='Warm low','Smooth low'
def L(eng,**k): return dict(eng=eng,**k)
def ph(mod,**k): return dict(eng=PH,p_mod=mod,**{**dict(ftype='Off',velo=.7,a=.001,s=1,r=.4),**k})
# pictures for Harmonics: 32 steps in time, 64 tones high
n=np.arange(1,65); tt=np.linspace(0,1,32)[:,None]
def organ(): a=np.zeros((32,64)); 
def still(d): a=np.zeros((32,64)); [a.__setitem__((slice(None),k-1),v) for k,v in d.items()]; return a
def ridge(c0,c1,w,base=.0): c=c0+(c1-c0)*(.5-.5*np.cos(2*np.pi*tt)); return np.clip(np.exp(-((n-c)/w)**2)+base/np.sqrt(n),0,1)
def rain(seed,dens): 
    r=np.random.RandomState(seed); a=np.zeros((32,64)); a[:,0]=.7
    for _ in range(dens): k=min(63,int(r.exponential(9))); c=r.randint(32); v=.4+.5*r.rand()
    r=np.random.RandomState(seed)
    for _ in range(dens):
        k=min(63,int(r.exponential(9))); c=r.randint(32); v=.45+.5*r.rand()
        for j in range(7): a[(c+j)%32,k]=max(a[(c+j)%32,k],v*(1-j/7))
    return a
ORG=still({1:.9,2:.85,3:.7,4:.75,6:.5,8:.55,10:.3,12:.35,16:.35,24:.2})
REED=still({k:(1/k)**.35*(1 if k%2 else .55) for k in range(1,30)})
STAIR=np.array([[.75 if k==0 else (.95 if k==1+(c//4)*2%15 else .15/(1+k*.2)) for k in range(64)] for c in range(32)])
VIB=('vib','all','fine',.12); PC=('press','all','cut',.2)
P=[]
# cat is the folder, with / for a folder inside a folder, as deep as you like: 'Keys/Organs'. A new name makes a new folder.
# Folders show in the order they first appear here, then the sounds that sit beside them.
def S(cat,name,tip,layers,g={},k=(),chord=None): P.append(dict(n=name,c=cat,t=tip,l=layers,g=g,k=[list(x) for x in ([VIB,PC]+list(k))],chord=chord))
LOW=[36]; ONE=[60]
# ---- Keys
S('Keys/Pianos','Electric piano','Play harder for more bell.',[L(F,f_alg='Two pairs',f_r1='1',f_r2='1',f_l2=.36,f_d2=2.2,f_r3='1',f_r4='14',f_l3=.55,f_l4=.34,f_d3=3.5,f_d4=.16,d=5,s=0,r=.3,velo=.75,ftype='Off')],dict(ch_amt=.28,ch_rate=.8,rv_mix=.2))
S('Keys/Pianos','Felt keys','A soft string piano that never was.',[ph('Plucked string',p_mat=.52,p_hard=.3,p_pos=.12,p_dec=11,p_stf=.12,r=.25),ph('Plucked string',p_mat=.45,p_hard=.25,p_pos=.11,p_dec=9,fine=6,level=.5,r=.25),L(C,c_w1='Sine',c_mix=0,level=.22,d=2.5,s=0,a=.004,velo=.9)],dict(rv_mix=.28,rv_size=.5,rv_tone=.35))
S('Keys/Organs','Church organ','Hold a chord in both hands.',[L(HA,pic=ORG,h_spd=0,h_shim=.1,h_dec=0,a=.04,s=1,r=.15,velo=0,ftype='Off'),L(HA,pic=ORG,oct=-1,h_spd=0,h_shim=.15,h_dec=0,a=.06,s=1,r=.2,velo=0,level=.45,ftype='Off')],dict(rv_mix=.5,rv_size=.8,rv_tone=.45))
S('Keys/Organs','Jazz organ','Mod wheel speeds up the swirl.',[L(F,f_alg='Organ',f_r1='½',f_r2='1',f_r3='2',f_r4='3',f_l2=1,f_l3=.5,f_l4=.75,f_d2=12,f_d3=12,f_d4=12,a=.004,s=1,r=.05,velo=0,ftype='Off')],dict(ch_amt=.6,ch_rate=1.1,drive=.18,rv_mix=.15),[('wheel','fx','ch_rate',.45)])
S('Keys/Plucked keys','Funky clav','Short and snappy.',[L(C,c_w1='Square',c_w2='Square',c_mix=.35,c_pw=.16,c_det=4,c_semi=0,ftype=WL,cut=700,res=.35,fenv=.35,fd=.22,fs=.05,d=1.1,s=.1,r=.08,velo=.8)],dict(ph_amt=.35,ph_rate=.4,rv_mix=.08),[('vel','all','cut',.12)])
S('Keys/Plucked keys','Harpsichord wire','Plucked metal strings in two octaves.',[ph('Plucked string',p_mat=.93,p_hard=1,p_pos=.07,p_dec=4,velo=.15,r=.12),ph('Plucked string',p_mat=.95,p_hard=1,p_pos=.09,p_dec=3,oct=1,level=.5,velo=.15,r=.1)],dict(rv_mix=.2,eq_lo=-3))
S('Keys/Plucked keys','Music box','Play up high.',[ph('Bell',p_mat=.6,p_pos=.3,p_hard=.8,p_dec=3,oct=1,r=1.2),L(F,f_alg='Tower plus one',f_r1='4',f_r2='11',f_l2=.25,f_d2=.1,f_l3=0,f_l4=0,level=.25,d=.5,s=0)],dict(rv_mix=.3,rv_size=.45))
# ---- Bass
MONO=dict(mode='One note',rv_mix=.03)
S('Bass/Deep','Fat bass','One note at a time. Play low.',[L(C,c_det=9,c_sub=.55,ftype=WL,cut=170,res=.28,fenv=.36,fa=.001,fd=.35,fs=.12,fdrv=.35,d=.8,s=.75,r=.12)],MONO,chord=LOW)
S('Bass/Growling','Acid line','Overlap keys to slide. Turn Brightness while playing.',[L(C,c_mix=0,ftype=WL,cut=210,res=.84,fenv=.42,fa=.001,fd=.24,fs=0,fdrv=.3,d=.5,s=.6,r=.05,velo=.5)],dict(mode='One note, smooth',glide=.07,drive=.3,rv_mix=.05,dl_mix=.12),[('vel','all','fenv',.1)],LOW)
S('Bass/Growling','Rubber bass','FM bass with a pop at the front.',[L(F,f_alg='Tower',f_r1='1',f_r2='1',f_r3='1',f_r4='3',f_l2=.52,f_l3=.34,f_l4=.28,f_d2=.5,f_d3=.25,f_d4=.08,d=1.6,s=.25,r=.1,ftype='Off')],dict(mode='One note',rv_mix=.04,drive=.08),chord=LOW)
S('Bass/Growling','Wobble growl','Hold a low note. Movement sets how deep it wobbles.',[L(W,w_tab='Vowels',w_pos=.35,w_uni=3,w_spr=14,w_sub=.45,ftype=WL,cut=500,res=.42,fdrv=.5,s=1,r=.1),L(C,c_w1='Square',c_mix=0,oct=-1,level=.3,ftype=SL,cut=180,s=1,r=.1)],dict(mode='One note',l1_rate=2.4,drive=.35,rv_mix=.05),[('w1',0,'cut',.28),('w1',0,'w_pos',.25)],LOW)
S('Bass/Deep','Upright bass','A big plucked string.',[ph('Plucked string',p_mat=.36,p_hard=.45,p_pos=.24,p_dec=3.5,p_stf=.03,r=.12),L(C,c_w1='Sine',c_mix=0,d=.7,s=0,level=.3,velo=.8)],dict(rv_mix=.08),chord=LOW)
S('Bass/Deep','Sub floor','Mostly felt, not heard. Needs real speakers.',[L(C,c_w1='Sine',c_w2='Triangle',c_mix=.25,c_det=0,a=.006,s=1,r=.12,ftype=SL,cut=900)],dict(mode='One note',drive=.12,rv_mix=0),chord=LOW)
# ---- Leads
S('Leads/Loud and bright','Super saw','Fourteen saws at once. Play big chords.',[L(C,c_uni=7,c_spr=26,c_det=6,ftype=SL,cut=9000,res=.05,a=.01,s=.9,r=.35),L(C,c_uni=5,c_spr=34,c_mix=0,oct=1,level=.35,ftype=SL,cut=12000,s=.9,r=.35)],dict(rv_mix=.25,dl_mix=.15))
S('Leads/Smooth','Singing lead','Overlap keys and it slides. The vibrato arrives late, like a singer.',[L(C,c_w1='Saw',c_w2='Square',c_mix=.4,c_pw=.35,c_det=5,ftype=WL,cut=1500,res=.3,fenv=.2,fdrv=.3,s=.9,r=.2)],dict(mode='One note, smooth',glide=.09,l1_rate=5.4,l1_fade=1,dl_mix=.25,rv_mix=.2),[('w1','all','fine',.07)],ONE)
S('Leads/Smooth','Theremin','Slides between every note. Play slowly.',[L(HA,pic=still({1:1,2:.42,3:.26,4:.14,5:.1}),h_spd=0,h_shim=0,h_dec=0,a=.18,s=1,r=.3,velo=.2,ftype='Off')],dict(mode='One note, smooth',glide=.28,l1_rate=6,l1_fade=.5,rv_mix=.35,rv_size=.6),[('w1','all','fine',.14),('w1','all','level',.03)],[69])
S('Leads/Loud and bright','Arcade hero','Crunchy game console sound.',[L(C,c_w1='Square',c_mix=0,c_pw=.25,s=.7,d=.3,r=.06,ftype='Off',velo=.2),L(C,c_w1='Square',c_mix=0,c_pw=.5,oct=1,level=.3,d=.12,s=0,ftype='Off')],dict(crush=.3,rv_mix=.05,dl_mix=.18,dl_fb=.35),chord=ONE)
S('Leads/Loud and bright','Screaming sync','Hit keys hard.',[L(W,w_tab='Sync sweep',w_pos=.15,w_uni=2,w_spr=9,ftype=SL,cut=7000,fa=.002,fd=.7,fs=.15,s=.9,r=.15)],dict(mode='One note',glide=.04,drive=.3,dl_mix=.2,rv_mix=.15),[('fenv',0,'w_pos',.75),('wheel',0,'w_pos',.4)],ONE)
S('Leads/Loud and bright','Metal lead','FM with teeth. Mod wheel bites harder.',[L(F,f_alg='Tower',f_r1='1',f_r2='2',f_r3='3',f_r4='1',f_l2=.42,f_l3=.3,f_l4=.3,f_d2=12,f_d3=12,f_d4=12,f_fb=.3,s=.9,r=.15,ftype=SL,cut=6500)],dict(mode='One note',glide=.05,l1_rate=5.5,l1_fade=.7,dl_mix=.22,rv_mix=.15),[('w1','all','fine',.06),('wheel',0,'f_l2',.35)],ONE)
# ---- Pads
S('Pads/Warm','Warm blanket','Hold a slow chord.',[L(C,c_uni=3,c_spr=16,c_det=8,ftype=WL,cut=850,res=.12,fenv=.12,fa=1.5,fd=3,fs=.6,a=.9,s=.9,r=1.8,velo=.3),L(C,c_w1='Triangle',c_mix=0,oct=-1,a=.6,s=.9,r=1.6,level=.5,velo=.3)],dict(l2_rate=.17,ch_amt=.4,ch_rate=.35,rv_mix=.35,rv_size=.6),[('w2',0,'cut',.08)])
S('Pads/Shimmering','Northern lights','A picture read slowly from left to right.',[L(HA,pic=ridge(3,26,4,.55),h_spd=.07,h_loop='Start over',h_shim=.7,h_dec=0,a=1.4,s=1,r=2.5,velo=.3,ftype='Off'),L(GR,g_src='Choir',g_scan=.04,g_size=.32,g_den=7,g_spray=.25,oct=-1,level=.55,a=2,s=1,r=2.5,velo=.3)],dict(rv_mix=.5,rv_size=.8,dl_mix=.2,dl_div='1/4'))
S('Pads/Warm','Slow ocean','Waves roll in and out under the chord.',[L(W,w_tab='Saw to square',w_pos=.3,w_scan=.28,w_uni=5,w_spr=18,ftype=SL,cut=1600,a=1.3,s=1,r=2.2,velo=.3),L(C,c_w1='Sine',c_mix=0,c_noise=.75,ftype='Middle only',cut=700,res=.15,level=.5,a=1.5,s=1,r=2.5,velo=0)],dict(l1_rate=.09,l1_key='Shared',l2_rate=.13,rv_mix=.4,rv_size=.7),[('w1',1,'cut',.2),('w1',1,'level',.28),('w2',0,'cut',.1)])
S('Pads/Shimmering','Glass cathedral','Chopped-up chimes in a huge room.',[L(GR,g_src='Glass',g_scan=.22,g_size=.34,g_den=7,g_spray=.35,g_scat=.03,g_wid=1,a=.5,s=1,r=2.5,velo=.3),L(GR,g_src='Glass',g_scan=.1,g_size=.25,g_den=5,g_spray=.6,oct=1,g_rev=.5,level=.3,a=1,s=1,r=2.5,velo=.3)],dict(rv_mix=.55,rv_size=.85,rv_tone=.7))
S('Pads/Warm','Frozen strings','An orchestra stuck in one moment.',[L(GR,g_src='Strings',g_scan=.03,g_size=.3,g_den=9,g_spray=.2,g_scat=.1,a=.45,s=1,r=1.4,velo=.5),L(GR,g_src='Strings',g_scan=.05,g_size=.3,g_den=7,g_spray=.3,oct=-1,level=.5,a=.6,s=1,r=1.6,velo=.5)],dict(rv_mix=.4,rv_size=.65))
# ---- Strings and wind
S('Strings and wind/Bowed','Fiddle','Bowed string. Press harder for more grit.',[ph('Bowed string',p_mat=.62,p_pos=.24,p_prs=.5,p_dec=6,a=.05,r=.14,velo=.5)],dict(l1_rate=5.6,l1_fade=.7,rv_mix=.25,rv_size=.45),[('w1','all','fine',.055),('press','all','p_prs',.4)],[67])
S('Strings and wind/Bowed','String section','Many players, slightly apart.',[L(C,c_uni=7,c_spr=17,c_det=5,ftype=SL,cut=2600,res=.05,ftrk=.4,a=.28,s=.95,r=.5,velo=.5),ph('Bowed string',p_mat=.5,p_pos=.2,p_prs=.4,a=.2,r=.4,level=.5,velo=.5),L(GR,g_src='Strings',g_scan=.2,g_size=.28,g_den=7,level=.5,a=.3,s=1,r=.6)],dict(l1_rate=5.2,l1_fade=.8,rv_mix=.35,rv_size=.6),[('w1',1,'fine',.05)])
S('Strings and wind/Plucked','Banjo','Short, bright and twangy.',[ph('Plucked string',p_mat=.9,p_hard=.95,p_pos=.09,p_dec=1.6,p_stf=.04,r=.1),ph('Drum',p_mat=.3,p_hard=.7,p_dec=.9,p_pos=.3,level=.18,r=.1)],dict(rv_mix=.1,eq_lo=-4,eq_hi=1.5))
S('Strings and wind/Plucked','Nylon guitar','Soft thumb on a nylon string.',[ph('Plucked string',p_mat=.58,p_hard=.5,p_pos=.27,p_dec=5,r=.18)],dict(rv_mix=.18))
S('Strings and wind/Blown','Clarinet','A reed flapping on a wooden pipe.',[ph('Reed pipe',p_mat=.55,p_prs=.45,p_hard=.5,p_air=.12,a=.03,r=.09,velo=.4)],dict(l1_rate=5,l1_fade=.8,rv_mix=.22),[('w1','all','fine',.03)],[62])
S('Strings and wind/Blown','Breathy flute','Mostly air at first, then a note.',[ph('Flute',p_mat=.45,p_prs=.4,p_air=.5,a=.04,r=.12,velo=.4)],dict(l1_rate=5.2,l1_fade=.6,rv_mix=.32,rv_size=.55),[('w1','all','fine',.045),('w1','all','level',.04)],[72])
S('Strings and wind/Bowed','Fifty-foot glass string','You could never build this one.',[ph('Bowed string',oct=-1,p_mat=1,p_pos=.45,p_prs=.75,p_dec=40,a=.3,r=1.5,velo=.3),ph('Plucked string',oct=-1,p_mat=1,p_hard=.8,p_pos=.4,p_dec=40,p_stf=.45,r=3,level=.8)],dict(rv_mix=.5,rv_size=.9,l2_rate=.2),[('w2',0,'p_pos',.3)])
# ---- Bells and drums
S('Bells and drums/Bells and gongs','Glass bell','Let it ring.',[ph('Bell',p_mat=.85,p_hard=.75,p_pos=.28,p_dec=9,r=4)],dict(rv_mix=.35,rv_size=.6))
S('Bells and drums/Tuned drums and bars','Marimba','Wooden bars, soft mallets.',[ph('Wooden bar',p_mat=.35,p_hard=.4,p_pos=.4,p_dec=7,r=.9)],dict(rv_mix=.18))
S('Bells and drums/Bells and gongs','Giant gong','Play one low note and wait.',[ph('Bell',oct=-1,p_mat=.75,p_hard=.15,p_pos=.17,p_dec=35,p_stf=.6,r=9),ph('Bell',oct=-1,semi=1,p_mat=.95,p_hard=.5,p_pos=.35,p_dec=20,p_stf=.95,level=.5,a=.7,r=9)],dict(rv_mix=.4,rv_size=.9,ph_amt=.2,ph_rate=.08),chord=[48])
S('Bells and drums/Tuned drums and bars','Steel drum','Island brightness.',[L(F,f_alg='Two pairs',f_r1='1',f_r2='2',f_l2=.4,f_d2=.35,f_r3='2',f_r4='3',f_l3=.55,f_l4=.4,f_d3=.9,f_d4=.25,f_inh=.06,d=1.3,s=0,r=.3,a=.002,ftype='Off',velo=.8)],dict(rv_mix=.2,ch_amt=.15))
S('Bells and drums/Drums','House-sized drum','The skin is bigger than your house.',[ph('Drum',oct=-1,p_mat=.45,p_hard=.35,p_pos=.3,p_dec=14,r=3),ph('Drum',oct=-1,p_mat=.7,p_hard=.9,p_pos=.12,p_dec=5,level=.35,r=1)],dict(rv_mix=.45,rv_size=.95,drive=.12),chord=[41])
S('Bells and drums/Drums','Kitchen kit','Low keys are deep drums, high keys are tins and lids.',[ph('Drum',hi=59,p_mat=.5,p_hard=.7,p_pos=.22,p_dec=3.5,r=.5),ph('Bell',lo=60,p_mat=.6,p_hard=1,p_pos=.1,p_dec=.6,p_stf=.85,r=.3),L(C,c_w1='Sine',c_mix=.5,c_w2='Sine',c_noise=.9,lo=60,ftype='High only',cut=5000,d=.09,s=0,r=.06,level=.5,velo=.8)],dict(rv_mix=.14,drive=.15))
# ---- Voices
S('Voices/Robots','Robot voice','Turn on the microphone, hold a chord and talk. Use headphones.',[L(V,v_src='Microphone',v_car=.85,v_air=.25,v_snap=.7,a=.01,s=1,r=.15,velo=0,ftype='Off')],dict(ch_amt=.2,rv_mix=.12))
S('Voices/Robots','Talking saw','The mod wheel moves the mouth.',[L(V,v_src='Built-in vowels',v_vow=0,v_car=.9,v_air=.1,a=.01,s=1,r=.12,ftype='Off')],dict(mode='One note, smooth',glide=.06,drive=.2,rv_mix=.12,dl_mix=.12),[('wheel',0,'v_vow',1),('rand',0,'v_vow',.4)],[48])
S('Voices/Choirs','Ghost choir','Singers made of smoke.',[L(GR,g_src='Choir',g_scan=.12,g_size=.28,g_den=8,g_spray=.3,a=.35,s=1,r=1.3,velo=.4),L(GR,g_src='Choir',g_scan=.07,g_size=.4,g_den=6,g_rev=.6,oct=1,level=.28,a=1,s=1,r=2,velo=.3)],dict(rv_mix=.5,rv_size=.75))
S('Voices/Choirs','Choir of machines','Robots humming through the vowels.',[L(V,v_src='Built-in vowels',v_mov=.35,v_car=.65,v_air=.2,a=.6,s=1,r=1.4,velo=.3,ftype='Off'),L(V,v_src='Built-in vowels',v_vow=.5,v_mov=.25,v_shift=4,oct=1,level=.35,a=.9,s=1,r=1.6,velo=.3,ftype='Off')],dict(ch_amt=.5,ch_rate=.4,rv_mix=.45,rv_size=.7))
S('Voices/Made from your recording','Cloud of you','Record a word first. It becomes a chord.',[L(GR,g_src='Yours',g_scan=.15,g_size=.2,g_den=8,g_spray=.12,g_wid=.9,a=.15,s=1,r=1,velo=.4)],dict(rv_mix=.35,rv_size=.6,dl_mix=.15))
S('Voices/Made from your recording','Your voice as keys','Record a note first. Each key replays it higher or lower.',[L(GR,g_src='Yours',g_play='Straight',g_pos=0,a=.002,s=1,r=.25,velo=.6,ftype='Off')],dict(rv_mix=.12))
S('Voices/Made from your recording','Robot says it back','Record a sentence, then hold a chord.',[L(V,v_src='Your recording',v_car=.85,v_air=.2,v_snap=.7,a=.01,s=1,r=.2,velo=0,ftype='Off')],dict(ch_amt=.25,rv_mix=.15))
# ---- Strange
S('Strange/Clashing','Ring of metal','Two sounds multiplied. Every key clashes differently.',[L(C,c_w1='Sine',c_mix=0,semi=6,fine=30,level=.0,s=1,r=1,ftype='Off'),ph('Bell',p_mat=.7,p_dec=8,p_pos=.3,p_hard=.6,r=2)],dict(rv_mix=.4,rv_size=.7,dl_mix=.2),[('l1',1,'level',.9)])
S('Strange/Clashing','Layer shakes layer','Layer 1 shakes layer 2 very fast. Mod wheel for chaos.',[L(C,c_w1='Triangle',c_mix=0,oct=1,semi=7,level=0,d=1.5,s=.3,r=.5,ftype='Off'),L(C,c_w1='Sine',c_mix=0,s=.9,d=2,r=.5,ftype='Off')],dict(rv_mix=.25,dl_mix=.2),[('l1',1,'fine',.45),('wheel',0,'semi',.5)])
S('Strange/Places','Radio from space','Someone is talking. You can almost hear it.',[L(GR,g_src='Babble',g_scan=.4,g_size=.09,g_den=3,g_spray=.5,g_scat=1.5,g_rev=.4,ftype='Middle only',cut=1500,res=.3,a=.05,s=1,r=.6),L(C,c_w1='Sine',c_mix=0,c_noise=.5,ftype='Middle only',cut=2500,res=.5,level=.25,a=.3,s=1,r=.6)],dict(l1_sh='Random steps',l1_rate=6,l2_sh='Random glide',l2_rate=.7,crush=.25,dl_mix=.35,dl_fb=.6,rv_mix=.3),[('w1',0,'g_pos',.5),('w2','all','cut',.2),('w1',0,'pan',.5)])
S('Strange/Places','Rain on the roof','Keys set how close the rain is.',[L(GR,g_src='Rain',g_scan=.9,g_size=.3,g_den=8,g_spray=.8,g_wid=1,a=.8,s=1,r=2,velo=.2),L(HA,pic=rain(4,60),h_spd=.35,h_shim=.5,h_str=.3,h_dec=0,level=.35,a=.4,s=1,r=2,ftype='Off')],dict(rv_mix=.4,rv_size=.6,dl_mix=.25))
S('Strange/Clashing','Broken robot','Hold a key and listen to it fail.',[L(W,w_tab='Digital',w_pos=.5,w_warp=.3,ftype=WL,cut=1500,res=.6,s=1,r=.1),L(F,f_alg='Three into one',f_r2='3',f_r3='7',f_l2=.4,f_l3=.3,f_l4=.3,f_fb=.8,f_d2=12,f_d3=12,f_d4=12,level=.35,s=1,r=.1)],dict(l1_sh='Random steps',l1_rate=9,l3_sh='On / off',l3_rate=5,crush=.35,drive=.2,rv_mix=.1,dl_mix=.2),[('w1',0,'w_pos',.5),('w1',0,'semi',.5),('w1',1,'f_l2',.5),('w3',1,'level',.5)],[48])
S('Strange','Picture stairs','A staircase drawn in the picture. Open Harmonics to redraw it.',[L(HA,pic=STAIR,h_spd=.5,h_shim=0,h_dec=0,a=.01,s=1,r=.5,ftype='Off')],dict(rv_mix=.3,dl_mix=.3,dl_div='1/8 dotted'))
# ---- Arps and splits
S('Arps and splits/Arpeggios','Night drive','Hold a chord.',[L(C,c_det=8,ftype=WL,cut=600,res=.4,fenv=.3,fd=.2,fs=.05,d=.3,s=.2,r=.15,velo=.4)],dict(ar_on='On',ar_pat='Up and down',ar_div='1/16',ar_oct=2,bpm=104,dl_mix=.3,dl_div='1/8 dotted',dl_fb=.45,rv_mix=.2,l2_rate=.08,l2_key='Shared'),[('w2','all','cut',.12)])
S('Arps and splits/Arpeggios','Ice crystals','Hold a chord up high.',[ph('Bell',p_mat=.9,p_hard=.9,p_pos=.2,p_dec=2.5,r=1.5),L(F,f_alg='Two pairs',f_r1='2',f_r2='7',f_l2=.25,f_d2=.15,f_l3=0,f_l4=0,level=.3,d=.4,s=0,r=.3)],dict(ar_on='On',ar_pat='Random',ar_div='1/16',ar_oct=3,ar_gate=.3,bpm=96,dl_mix=.35,dl_fb=.55,rv_mix=.4,rv_size=.7))
S('Arps and splits/Arpeggios','Pulse engine','Keeps going after you let go. Press a new chord to change it.',[L(W,w_tab='Thin to wide',w_pos=.5,w_uni=3,w_spr=12,ftype=WL,cut=900,res=.3,fenv=.25,fd=.15,fs=.1,d=.25,s=.3,r=.1),L(C,c_w1='Square',c_mix=0,oct=-1,level=.4,ftype=SL,cut=400,d=.2,s=.3,r=.08)],dict(ar_on='On',ar_hold='On',ar_pat='As played',ar_div='1/16',ar_gate=.5,ar_sw=.12,bpm=120,dl_mix=.18,rv_mix=.12,l1_rate=.11,l1_key='Shared'),[('w1',0,'w_pos',.35)])
S('Arps and splits/Splits','Bass left, piano right','Keys below middle C play bass. The rest play electric piano.',[L(C,hi=59,c_det=7,c_sub=.5,ftype=WL,cut=260,res=.2,fenv=.28,fd=.3,fs=.15,s=.7,r=.12),L(F,lo=60,f_alg='Two pairs',f_r1='1',f_r2='1',f_l2=.34,f_d2=2.2,f_r3='1',f_r4='14',f_l3=.55,f_l4=.32,f_d3=3.5,f_d4=.16,d=5,s=0,r=.3,velo=.75,ftype='Off')],dict(ch_amt=.15,rv_mix=.15))
S('Start from scratch','Plain saw','One buzzy wave and nothing else. Build on it.',[L(C,c_mix=0,ftype='Off',s=1,r=.1)],dict(rv_mix=0))
for more_ in ('library','classics','keyboards','shapes','moves'): exec(compile(open(f'{H}/{more_}.py').read(),more_+'.py','exec')) # the other few hundred sounds
def tidy():
    assert len({p['n'] for p in P})==len(P),'two sounds share a name'; seen={}
    for p in P:
        f=p['c'].split('/'); assert all(x and x==x.strip() for x in f),p['c']
        for i in range(len(f)): seen.setdefault('/'.join(f[:i+1]),len(seen))
    P.sort(key=lambda p:(lambda f:[f[0]=='Start from scratch']+[seen['/'.join(f[:i+1])] for i in range(len(f))]+[1e9])(p['c'].split('/')))
tidy()
def loud(x,sr=48000):
    from scipy.signal import lfilter,butter,sosfilt
    b,a=[1.53512485958697,-2.69169618940638,1.19839281085285],[1,-1.69065929318241,.73248077421585]; y=lfilter(b,a,x,axis=0); y=lfilter([1,-2,1],[1,-1.99004745483398,.99007225036621],y,axis=0); p=(y**2).sum(1); k=int(.4*sr); c=np.cumsum(np.r_[0,p]); m=(c[k:]-c[:-k])/k; return -.691+10*np.log10(m.max()+1e-12)
def play_once(args):
    i,tr=args; from host import Synth,S as so; p=P[i]; s=Synth(); s.patch(p['l'],{**p['g'],'trim':tr},p['k'])
    sr=48000; t=np.arange(sr*12)/sr; mic=np.random.RandomState(1).randn(len(t))*.08*(np.sin(t*9)>0) if any(l.get('v_src')=='Microphone' for l in p['l']) else None
    ch=p['chord'] or [60,64,67]; [s.on(n,.75) for n in ch]; x=s.run(max([2.5]+[l.get(k,0)+1.2 for l in p['l'] for k in ('a','fa')]),mic); [s.off(n) for n in ch]; z=s.run(1); pk=abs(np.r_[x,z]).max(); so.s_quiet(); return loud(np.r_[x,z]),float(pk)
def play(args): # sounds that change by chance are played three times, and the middle result counts
    i,_=args; p=P[i]; luck=any(c[0]=='rand' for c in p['k']) or any(str(v).startswith('Random') for v in p['g'].values()) or any(l['eng'] in (GR,V) for l in p['l'])
    r=sorted(play_once(args) for _ in range(3 if luck else 1)); return r[len(r)//2]
if __name__=='__main__':
    from multiprocessing import Pool; import params as PR
    # A sound that hasn't changed keeps the level it had, so only new or edited sounds are played here. --all measures every one again.
    F=H+'/../web/presets.js'; rec=[json.loads(json.dumps(dict(n=p['n'],c=p['c'],t=p['t'],l=[{k:(''.join('%x'%int(round(float(v)*15)) for v in np.clip(x,0,1).ravel()) if k=='pic' else x) for k,x in l.items()} for l in p['l']],g=dict(p['g']),k=p['k']))) for p in P]
    old={} if '--all' in sys.argv or not os.path.exists(F) else {q['n']:q for q in json.loads(open(F).read().split('const PRESETS=',1)[1].rstrip().rstrip(';'))}
    def same(q): o=old.get(q['n']); return o and o['l']==q['l'] and o['k']==q['k'] and {k:v for k,v in o['g'].items() if k!='trim'}==q['g']
    todo=[i for i,q in enumerate(rec) if not same(q)]; tr=[1.]*len(P)
    for i,q in enumerate(rec):
        if i not in todo: tr[i]=old[q['n']]['g']['trim']
    with Pool(4) as pool:
        for it in range(4 if todo else 0):
            r=pool.map(play,[(i,tr[i]) for i in todo])
            for i,(l,pk) in zip(todo,r):
                if it<3: tr[i]=min(6,max(.03,tr[i]*10**((-19.5-l)/20)))
                else: print('%-26s loudness %6.1f  peak %.2f  level %.2f%s'%(P[i]['n'],l,pk,tr[i],'  <<<' if abs(l+19.5)>1 else ''))
    for q,t in zip(rec,tr): q['g']['trim']=round(t,3)
    out=[json.dumps(q,ensure_ascii=False,separators=(',',':')) for q in rec]; print(len(todo),'measured,',len(P)-len(todo),'unchanged')
    open(F,'w').write('// Made by engine/presets.py. Do not edit. pic = drawing, 32 steps of 64 tones, 0 to f.\nconst PRESETS=[\n'+',\n'.join(out)+'\n];\n'); print(len(P),'sounds')
