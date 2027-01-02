#!/usr/bin/env python3
"""The one list of every knob. Writes engine/params.h (for the sound code) and web/params.js (for the page).
Row: id, name, kind, min, max, default (real value), unit, help, options.  Kinds: lin, exp, int, sq, cu, opt"""
import json, math, os
K=dict(lin=0,exp=1,int=2,sq=3,cu=4,opt=2)
def r(id,name,kind,lo,hi,d,unit='',help='',opts=None):
    if kind=='opt': lo,hi=0,len(opts)-1
    return dict(id=id,name=name,kind=kind,lo=lo,hi=hi,d=d,unit=unit,help=help,opts=opts)
ENG=['Classic','FM','Wavetable','Grains','Harmonics','Physical','Voice','Keys']
WAV=['Saw','Square','Triangle','Sine']
L=[
 r('on','On','int',0,1,0), r('eng','Sound type','opt',0,0,0,opts=ENG),
 r('level','Volume','sq',0,1,.7,'%','How loud this layer is.'),
 r('pan','Left / right','lin',-1,1,0,'pan','Where it sits between your two speakers.'),
 r('oct','Octave','int',-3,3,0,'','Moves the layer up or down by whole octaves.'),
 r('semi','Half steps','int',-12,12,0,'','Moves it by single piano keys. 7 makes a power chord with another layer.'),
 r('fine','Tune','lin',-100,100,0,'c','Tiny tuning changes. 100 is one piano key.'),
 r('lo','Lowest key','int',0,127,0,'note','Keys below this stay silent for this layer.'),
 r('hi','Highest key','int',0,127,127,'note','Keys above this stay silent for this layer.'),
 r('velo','Touch','lin',0,1,.6,'%','How much harder playing makes it louder.'),
 r('ftype','Filter','opt',0,0,2,'','What gets carved away.',['Off','Warm low','Smooth low','Middle only','High only','Notch','Steep low','Acid low','Growl low','Growl high','Comb']),
 r('cut','Brightness','exp',30,20000,12000,'hz','Where the carving starts. Lower is darker.'),
 r('res','Edge','lin',0,1,.1,'%','A whistle right at the carving point.'),
 r('fenv','Opens with note','lin',-1,1,0,'%','How far the filter shape below moves the brightness.'),
 r('ftrk','Follows keys','lin',0,1,.3,'%','Higher keys get brighter.'),
 r('fdrv','Warmth','lin',0,1,0,'%','Pushes the filter until it growls a little.'),
 r('a','Fade in','cu',.001,8,.004,'s','Time to reach full volume.'), r('d','Settle','cu',.005,12,.6,'s','Time to drop to the hold level.'),
 r('s','Hold level','lin',0,1,.8,'%','Volume while you keep the key down.'), r('r','Fade out','cu',.005,12,.25,'s','Time to go silent after you let go.'),
 r('fa','Fade in','cu',.001,8,.002,'s','Filter shape: time to open.'), r('fd','Settle','cu',.005,12,.5,'s','Filter shape: time to drop.'),
 r('fs','Hold level','lin',0,1,.3,'%','Filter shape: level while held.'), r('fr','Fade out','cu',.005,12,.3,'s','Filter shape: time to close.'),
 # Classic
 r('c_w1','Wave A','opt',0,0,0,'','Saw is buzzy, square is hollow, triangle and sine are soft.',WAV), r('c_w2','Wave B','opt',0,0,0,'','A second wave playing along.',WAV),
 r('c_mix','A / B mix','lin',0,1,.5,'%','Left is only wave A, right is only wave B.'), r('c_semi','B half steps','int',-24,24,0,'','Moves wave B by piano keys.'),
 r('c_det','B detune','lin',0,50,7,'c','Slightly out of tune makes it thick.'), r('c_pw','Pulse width','lin',.05,.95,.5,'%','Changes how nasal a square wave is.'),
 r('c_uni','Copies','int',1,7,1,'','Stacks copies of the sound.'), r('c_spr','Copy spread','lin',0,80,18,'c','How far out of tune the copies are.'),
 r('c_sub','Deep octave','lin',0,1,0,'%','Adds a low tone one octave down.'), r('c_noise','Hiss','sq',0,1,0,'%','Adds noise, like wind.'),
 # FM
 r('f_alg','Wiring','opt',0,0,1,'','Which tone shakes which.',['Tower','Two pairs','Three into one','One into three','Tower plus one','Organ']),
 r('f_r1','Tone 1 pitch','opt',0,0,1,'','As a multiple of the key you play.',['½']+[str(i) for i in range(1,17)]), r('f_r2','Tone 2 pitch','opt',0,0,1,'','As a multiple of the key you play.',['½']+[str(i) for i in range(1,17)]),
 r('f_r3','Tone 3 pitch','opt',0,0,1,'','As a multiple of the key you play.',['½']+[str(i) for i in range(1,17)]), r('f_r4','Tone 4 pitch','opt',0,0,14,'','As a multiple of the key you play.',['½']+[str(i) for i in range(1,17)]),
 r('f_l2','Tone 2 amount','lin',0,1,.3,'%','More amount is brighter.'), r('f_l3','Tone 3 amount','lin',0,1,.3,'%','More amount is brighter.'), r('f_l4','Tone 4 amount','lin',0,1,.2,'%','More amount is brighter.'),
 r('f_d2','Tone 2 fade','cu',.01,12,1.5,'s','How fast its brightness dies.'), r('f_d3','Tone 3 fade','cu',.01,12,2,'s','How fast its brightness dies.'), r('f_d4','Tone 4 fade','cu',.01,12,.3,'s','How fast its brightness dies.'),
 r('f_fb','Self shake','lin',0,1,0,'%','Tone 4 shakes itself. Ends in noise.'), r('f_inh','Clang','lin',0,1,0,'%','Bends the tones off pitch, like metal.'),
 # Wavetable
 r('w_tab','Wave set','opt',0,0,0,'','Each set holds 32 wave shapes.',['Saw to square','Thin to wide','Vowels','Bell metal','Sync sweep','Folded','Digital','Organ pipes','Growl','Reeds','Hollow to full','Comb sweep','Plucked','Metal sheets','Few bits','Glassy','Two voices','Round to sharp','Laser','Wind organ','Brass swell','Crowd','Square garden','Teeth','Yours']),
 r('w_pos','Position','lin',0,1,.3,'%','Slides through the 32 shapes.'), r('w_scan','Drift','lin',0,1,0,'%','Moves the position by itself.'),
 r('w_warp','Lean','lin',0,1,0,'%','Squeezes the wave to one side for more bite.'), r('w_uni','Copies','int',1,7,1,'','Stacks copies of the sound.'), r('w_spr','Copy spread','lin',0,80,15,'c','How far out of tune the copies are.'),
 r('w_sub','Deep octave','lin',0,1,0,'%','Adds a low tone one octave down.'), r('w_noise','Hiss','sq',0,1,0,'%','Adds noise, like wind.'),
 # Grains
 r('g_src','Recording','opt',0,0,0,'','What gets chopped up.',['Choir','Glass','Strings','Rain','Babble','Yours']),
 r('g_play','Style','opt',0,0,0,'','Cloud chops it. Straight plays it like a tape.',['Cloud','Straight','Loop']),
 r('g_pos','Position','lin',0,1,.3,'%','Where in the recording it plays from.'), r('g_scan','Travel','sq',0,2,.1,'x','How fast it moves through. 0 freezes time.'),
 r('g_size','Grain length','sq',.012,.5,.16,'s','Short is buzzy, long is smooth.'), r('g_den','Thickness','int',1,12,6,'','How many grains overlap.'),
 r('g_spray','Scatter','sq',0,1,.15,'%','Picks grains from nearby spots.'), r('g_scat','Pitch scatter','sq',0,12,.06,'st','Each grain lands a little off pitch.'),
 r('g_wid','Width','lin',0,1,.7,'%','Spreads grains left and right.'), r('g_rev','Backwards','lin',0,1,0,'%','Chance that a grain plays in reverse.'),
 # Harmonics
 r('h_tilt','Tilt','lin',-1,1,0,'%','Left favors the low tones, right the high ones.'), r('h_str','Stretch','sq',0,1,0,'%','Pulls the tones apart until it sounds like metal.'),
 r('h_oe','Hollow','lin',0,1,0,'%','Removes every second tone.'), r('h_dec','High tones fade','lin',0,1,.2,'%','High tones die away first, like a plucked string.'),
 r('h_shim','Shimmer','lin',0,1,.2,'%','Each tone gets louder and softer by itself.'), r('h_pos','Start at','lin',0,1,0,'%','Where in the picture a note starts.'),
 r('h_spd','Picture speed','sq',0,4,.25,'hz','How fast it reads your picture, in passes a second.'), r('h_loop','At the end','opt',0,0,1,'','What happens at the right edge.',['Stay there','Start over','Go back']),
 # Physical
 r('p_mod','Object','opt',0,0,0,'','What you are playing.',['Plucked string','Bowed string','Reed pipe','Flute','Bell','Wooden bar','Drum']),
 r('p_mat','Material','lin',0,1,.6,'%','Left is soft like wood or nylon, right is hard like glass.'), r('p_pos','Where you hit','lin',.02,.5,.2,'%','Near the edge is thin, the middle is round.'),
 r('p_hard','Hardness','lin',0,1,.6,'%','A soft thumb or a hard pick.'), r('p_dec','Ring time','exp',.1,40,4,'s','How long it keeps ringing.'),
 r('p_stf','Stiffness','sq',0,1,.05,'%','Stiff objects sound more like bells.'), r('p_prs','Pressure','lin',0,1,.5,'%','How hard you bow or blow.'), r('p_air','Breath','sq',0,1,.15,'%','Air noise in the pipe.'),
 # Voice
 r('v_src','Voice from','opt',0,0,0,'','Whose mouth shapes the sound.',['Built-in vowels','Microphone','Your recording']),
 r('v_vow','Vowel','lin',0,1,0,'vow','Slides through ah, eh, ee, oh, oo.'), r('v_mov','Vowel drift','lin',0,1,0,'%','Moves through the vowels by itself.'),
 r('v_shift','Mouth size','lin',-12,12,0,'st','Left is a giant, right is a mouse.'), r('v_car','Buzz','lin',0,1,.7,'%','How bright the robot is underneath.'),
 r('v_air','Breath','sq',0,1,.12,'%','Whisper mixed into the buzz. Helps you hear S and T.'), r('v_snap','Clearness','lin',0,1,.6,'%','How tightly it follows your words.'),
 # added Jan 2: always at the end, so older numbers keep their places
 r('hpf','Low cut','exp',16,8000,16,'hz','Takes away the deep part first. All the way left is off.'),
 r('age','Age','lin',0,1,0,'%','Every note is a little off, and wanders, like an old synth with warm parts.'),
 r('c_sync','Lock B to A','opt',0,0,0,'','Each time wave A starts over, wave B has to start over too.',['Off','On']),
 r('c_xm','B shakes A','lin',0,1,0,'%','Wave B wobbles the pitch of wave A, far too fast to hear as a wobble.'),
 r('c_ring','A times B','lin',0,1,0,'%','Multiplies the two waves. New tones appear that neither one had.'),
 r('c_fold','Fold','lin',0,1,0,'%','Bends the tops of the wave back down, again and again.'),
 r('c_w3','Wave C','opt',0,0,0,'','A third wave.',WAV), r('c_l3','C volume','lin',0,1,0,'%','How loud wave C is.'),
 r('c_semi3','C half steps','int',-24,24,-12,'','Moves wave C by piano keys.'),
 # Keys: organs and electric pianos
 r('k_mod','Keyboard','opt',0,0,0,'','What kind of keyboard it is.',['Wheel organ','Transistor organ','Tine piano','Reed piano','Clav','Electric grand']),
 r('k_b1','One octave down','int',0,8,8,'','Pull it down for more. Organ players call this the 16 foot bar.'),
 r('k_b2','Low fifth','int',0,8,0,'','Pull it down for more. Organ players call this the 5⅓ foot bar.'),
 r('k_b3','The note itself','int',0,8,8,'','Pull it down for more. Organ players call this the 8 foot bar.'),
 r('k_b4','One octave up','int',0,8,6,'','Pull it down for more. Organ players call this the 4 foot bar.'),
 r('k_b5','High fifth','int',0,8,0,'','Pull it down for more. Organ players call this the 2⅔ foot bar.'),
 r('k_b6','Two octaves up','int',0,8,0,'','Pull it down for more. Organ players call this the 2 foot bar.'),
 r('k_b7','High third','int',0,8,0,'','Pull it down for more. Organ players call this the 1⅗ foot bar.'),
 r('k_b8','Higher fifth','int',0,8,0,'','Pull it down for more. Organ players call this the 1⅓ foot bar.'),
 r('k_b9','Three octaves up','int',0,8,0,'','Pull it down for more. Organ players call this the 1 foot bar.'),
 r('k_perc','Ping','opt',0,0,0,'','A short ping on the first key you press. Lift every key to hear it again.',['Off','An octave up','A high fifth']),
 r('k_pd','Ping fade','exp',.05,2,.3,'s','How fast the ping dies.'), r('k_click','Key click','lin',0,1,.35,'%','The small crackle as a key goes down.'),
 r('k_worn','Worn wheels','lin',0,1,.2,'%','Neighbor notes leak through, as in an old machine.'),
 r('k_tone','Tone','lin',0,1,.5,'%','Left is round, right is bright.'), r('k_bark','Bark','lin',0,1,.4,'%','Hard notes growl. Play harder for more.'),
 r('k_hard','Hammer','lin',0,1,.5,'%','A soft or a hard hammer.'), r('k_ring','Ring time','exp',.2,30,8,'s','How long a held note rings.'),
 # Wavetable, deeper
 r('w_m1','Bend the wave','opt',0,0,0,'','Changes the shape itself, before anything else.',['Off','Restart','Squeeze','Bend','Mirror','Stairs','Fold','Flip','Ring']), r('w_a1','How much','lin',0,1,.4,'%','How far to bend it.'),
 r('w_m2','Bend it again','opt',0,0,0,'','A second bend, on top of the first.',['Off','Restart','Squeeze','Bend','Mirror','Stairs','Fold','Flip','Ring']), r('w_a2','How much','lin',0,1,.4,'%','How far to bend it.'),
 r('w_sm','Move its tones','opt',0,0,0,'','Takes the sound apart into pure tones, moves them, and puts it back together.',['Off','Stretch','Mouth','Fixed mouth','Smear','Scatter','Spiral','Hollow','Skew']), r('w_sa','How far','lin',-1,1,0,'%','Left and right do opposite things. The middle does nothing.'),
]
SH=['Smooth','Triangle','Ramp','On / off','Random steps','Random glide','Drawn','Chaos']
WDIV=['Off','1/32','1/16','1/8 triplet','1/8','1/8 dotted','1/4 triplet','1/4','1/4 dotted','1/2','1 bar','2 bars','4 bars','8 bars']
DIV=['1/32','1/16 triplet','1/16','1/8 triplet','1/8','1/8 dotted','1/4','1/4 dotted','1/2','1 bar']
G=[ r('vol','Master volume','sq',0,1,.75,'%','Overall loudness.'),
 r('trim','Sound level','sq',0,6,1,'x','Evens out how loud this sound is next to the others.'),
 r('m_bri','Brightness','lin',0,1,.5,'bi','Darker or brighter, all layers.'), r('m_chr','Character','lin',0,1,.5,'bi','The main knob of each sound type.'),
 r('m_mov','Movement','lin',0,1,.5,'bi','Less or more wobble and drift.'), r('m_atk','Fade in','lin',0,1,.5,'bi','Quicker or slower starts.'),
 r('m_rel','Fade out','lin',0,1,.5,'bi','Shorter or longer endings.'), r('m_echo','Echo','lin',0,1,.5,'bi','Less or more echo.'), r('m_spc','Space','lin',0,1,.5,'bi','A dry closet or a cathedral.'),
]
for i in (1,2,3):
    G+=[r(f'l{i}_sh','Shape','opt',0,0,0,'','The path the wobble follows.',SH), r(f'l{i}_rate','Speed','exp',.03,40,[5,.25,2][i-1],'hz','Wobbles per second.'),
        r(f'l{i}_fade','Ease in','sq',0,5,0,'s','The wobble grows after the note starts.'), r(f'l{i}_key','Restarts','opt',0,0,1,'','Each key starts its own wobble, or all keys share one.',['Shared','Each key'])]
G+=[ r('mode','Play','opt',0,0,0,'','Chords, or one note at a time.',['Chords','One note','One note, smooth']), r('glide','Slide','cu',0,3,0,'s','Slides from note to note.'),
 r('bend','Bend range','int',1,24,2,'','Half steps the pitch wheel can bend.'), r('poly','Most notes','int',4,16,16,'','Lower this if the sound crackles.'),
 r('ar_on','Arpeggiator','opt',0,0,0,'','Plays your chord one note at a time.',['Off','On']), r('ar_pat','Order','opt',0,0,0,'','',['Up','Down','Up and down','As played','Random','Chord']),
 r('ar_div','Note length','opt',0,0,2,'','',DIV[:7]), r('ar_gate','Note hold','lin',.05,1,.6,'%','Short and bouncy or long and joined.'), r('ar_oct','Octaves','int',1,4,1,'',''),
 r('ar_hold','Keeps going','opt',0,0,0,'','Carries on after you let go.',['Off','On']), r('ar_sw','Swing','lin',0,.6,0,'%',''), r('bpm','Tempo','lin',40,220,110,'bpm','Beats a minute, for the arpeggiator and the echo.'),
 r('crush','Crush','lin',0,1,0,'%','Old video game grit.'), r('drive','Drive','lin',0,1,0,'%','From warm to fuzzy.'),
 r('ch_amt','Chorus','lin',0,1,0,'%','Sounds like several players at once.'), r('ch_rate','Chorus speed','exp',.05,8,.6,'hz',''),
 r('ph_amt','Phaser','lin',0,1,0,'%','A slow swoosh, like a jet.'), r('ph_rate','Phaser speed','exp',.03,8,.3,'hz',''),
 r('dl_mix','Echo','lin',0,1,0,'%','How loud the repeats are.'), r('dl_div','Echo time','opt',0,0,5,'','Follows the tempo.',DIV[:9]), r('dl_fb','Repeats','lin',0,.95,.4,'%',''), r('dl_tone','Echo tone','lin',0,1,.5,'%','Darker repeats sound further away.'),
 r('rv_mix','Space','lin',0,1,.15,'%','How much room you hear.'), r('rv_size','Room size','lin',0,1,.5,'%',''), r('rv_tone','Room tone','lin',0,1,.5,'%',''),
 r('eq_lo','Bass','lin',-12,12,0,'db',''), r('eq_hi','Treble','lin',-12,12,0,'db',''),
 # added Jan 2, always at the end
 r('rs_amt','Spinning speaker','lin',0,1,0,'%','A speaker that turns inside its box. Made for organs.'), r('rs_spd','Spin','opt',0,0,1,'','It takes a moment to speed up, like a real one.',['Stopped','Slow','Fast']),
 r('en_amt','Ensemble','lin',0,1,0,'%','Turns one player into a whole section. Made for strings.'),
 r('tr_amt','Tremble','lin',0,1,0,'%','Louder and softer, over and over.'), r('tr_rate','Tremble speed','exp',.3,14,5,'hz',''), r('tr_wid','Side to side','lin',0,1,0,'%','Left, it trembles in place. Right, it swings between your ears.'),
 r('sp_amt','Spring','lin',0,1,0,'%','A metal spring in a box, as in old guitar amps. Boingy.'),
]
# a fourth wobble, then the extra knobs of all four, then the sound's own knobs (added Jan 2)
G+=[r('l4_sh','Shape','opt',0,0,0,'','The path the wobble follows.',SH), r('l4_rate','Speed','exp',.03,40,1,'hz','Wobbles per second.'), r('l4_fade','Ease in','sq',0,5,0,'s','The wobble grows after the note starts.'), r('l4_key','Restarts','opt',0,0,1,'','Each key starts its own wobble, or all keys share one.',['Shared','Each key'])]
for i in (1,2,3,4):
    G+=[r(f'x{i}_div','Lock to tempo','opt',0,0,0,'','How long one round takes, counted in beats. Tempo is under Arpeggiator and play.',WDIV), r(f'x{i}_run','Goes around','opt',0,0,0,'','Once turns it into a path that each note follows one time.',['Over and over','Once']),
        r(f'x{i}_from','Starts at','lin',0,1,0,'%','Where on the path it begins.'), r(f'x{i}_soft','Soften','lin',0,1,0,'%','Rounds off the corners and jumps.'), r(f'x{i}_way','Pulls','opt',0,0,0,'','Both ways around the knob, or only up or down from it. Down is the one for ducking and gating.',['Both ways','Only up','Only down'])]
G+=[r(f'mk{i}',f'My knob {i}','lin',0,1,0,'%','A knob of your own. Plug it into as many things as you like, then turn them all at once.') for i in (1,2,3,4)]
# paths to start drawing from: [across 0 to 1, up -1 to 1, bend of the line that follows -1 to 1]
def steps(v): return [q for i,y in enumerate(v) for q in ([i/len(v),y,0],[(i+1)/len(v),y,0])]
PATHS={'Hill':[[0,-1,0],[.5,1,0],[1,-1,0]], 'Pump':[[0,-1,.45],[.55,1,0],[1,1,0]], 'Pluck':[[0,1,-.6],[1,-1,0]], 'Swell and drop':[[0,-1,.6],[.8,1,0],[.86,-1,0],[1,-1,0]],
 'Gate':steps([1,-1]*4), 'Gallop':steps([1,-.2,.5,1,-.2,.5,1,0]), 'Stairs up':steps([-1,-.6,-.2,.2,.6,1]), 'Stairs down':steps([1,.6,.2,-.2,-.6,-1]), 'Zigzag':[[0,0,0],[.125,1,0],[.375,-.75,0],[.58,.55,0],[.75,-.35,0],[.9,.2,0],[1,0,0]],
 'Bounce':[[0,1,.5],[.22,-1,-.5],[.38,.3,.5],[.54,-1,-.5],[.65,-.3,.5],[.76,-1,-.5],[.84,-.65,.5],[.92,-1,0],[1,-1,0]], 'Heartbeat':[[0,-1,0],[.06,1,-.4],[.2,-1,0],[.26,.4,-.4],[.42,-1,0],[1,-1,0]], 'Jumpy':steps([-.2,.7,-1,.3,1,-.5,.1,-.8]), 'Two hills':[[0,-1,0],[.2,.4,0],[.4,-.6,0],[.7,1,0],[1,-1,0]], 'Creep up':[[0,-1,.8],[1,1,0]]}
def bend(t,c): k=1+abs(c)*6; return t**k if c>=0 else 1-(1-t)**k
def path(p,n=1025):
    """points -> the line the engine follows"""
    import numpy as np
    if isinstance(p,str): p=PATHS[p]
    o=np.empty(n); j=0
    for i in range(n):
        x=i/(n-1)
        while j<len(p)-2 and x>=p[j+1][0]: j+=1
        a,b=p[j],p[j+1]; w=b[0]-a[0]; o[i]=b[1] if w<1e-6 else a[1]+(b[1]-a[1])*bend(min(1,max(0,(x-a[0])/w)),a[2])
    return o
def norm(p,v):
    lo,hi,k=p['lo'],p['hi'],p['kind']
    if hi==lo: return 0
    if k=='exp': return math.log(v/lo)/math.log(hi/lo)
    x=max(0,(v-lo)/(hi-lo)); return x**.5 if k=='sq' else x**(1/3) if k=='cu' else x
if __name__=='__main__':
    here=os.path.dirname(os.path.abspath(__file__))
    h='// Made by params.py. Do not edit.\n#pragma once\nconstexpr int NL=%d, NG=%d, LAYERS=4, NP=NG+NL*LAYERS;\n'%(len(L),len(G))
    h+='enum LP{'+','.join('L_'+p['id'] for p in L)+'};\nenum GP{'+','.join('G_'+p['id'] for p in G)+'};\n'
    h+='struct PI_{float lo,hi;int kind;float def;};\n'
    for n,a in (('LI',L),('GI',G)): h+='constexpr PI_ %s[]={%s};\n'%(n,','.join('{%g,%g,%d,%.7g}'%(p['lo'],p['hi'],K[p['kind']],norm(p,p['d'])) for p in a))
    open(here+'/params.h','w').write(h)
    js='// Made by engine/params.py. Do not edit.\nconst ENGINES=%s;\nconst LAYER_PARAMS=%s;\nconst GLOBAL_PARAMS=%s;\nconst PATHS=%s;\n'%tuple(json.dumps(x,ensure_ascii=False).replace('}, {','},\n {') for x in (ENG,L,G,PATHS))
    open(here+'/../web/params.js','w').write(js); print(len(L),len(G))
