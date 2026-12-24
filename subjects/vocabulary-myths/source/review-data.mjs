import fs from 'fs';import {W} from './data.js';import {W2} from './data2.js';import {W3} from './data3.js';import {W4} from './data4.js';import {W5} from './data5.js';import {W6} from './data6.js';import {W7} from './data7.js';import {W8} from './data8.js';import {W9} from './data9.js';import {W10} from './data10.js';import {W11} from './data11.js';import {W12} from './data12.js';
const A={...W,...W2,...W3,...W4,...W5,...W6,...W7,...W8,...W9,...W10,...W11,...W12};const lines=JSON.parse(fs.readFileSync('lines.json')),F=Object.fromEntries(fs.readFileSync('review-questions.txt','utf8').trim().split('\n').map(l=>{const[w,t,o,y,x]=l.split('|');return[w,{t,o:o.split(','),y,x}]}));
const OWN={inadvertent:'And my mother said that it must have been [inadvertent], sir. It was an accident. The boy would never.',incompatible:'The word is [incompatible]. I don’t care for it. It sounds as if somebody must have done something wrong. But I’ve been thinking of the swans and the wolves.',indispensable:'“What’s [indispensable]?” said Idunn. “The apples?” I said no.',moderation:'Rules. One: [moderation]. Not high, not low.',ruse:'“It’s a [ruse], Thor. Nobody laughs at a ruse. They admire it.”',disparage:'She spoke of Leto the way that people [disparage] a neighbor.',exorbitant:'It was so [exorbitant] that at first nobody was even angry. They would have laughed, if he had been laughing.'};Object.assign(OWN,{"dismantle": "We [dismantle] him, and we use every part. Nothing is wasted. It’s respectful.", "encompass": "It should go all the way around the outside. It will [encompass] the land like a ring, and it’ll be too wide for anybody to cross.", "resourceful": "“My cousin says you made us out of maggots.” “We were being [resourceful].”", "calibrate": "We need to [calibrate] them. Every light gets its own road and its own speed, so it’s back where it should be exactly when it should be.", "demarcate": "The border’s [demarcated]. I used white stones, so nobody can say that they didn’t see it.", "fortify": "Wall’s up. I [fortified] the east side twice. I kept thinking about her pointing.", "repercussion": "“Actions have [repercussions],” said Hermes. “Yes,” said Prometheus. “I’d noticed.”", "trajectory": "My [trajectory] is fixed. I go up from the east, over the top and down into the west, and I can’t stop.", "inanimate": "They were [inanimate]. A wave could roll one over, and it would lie the new way up until the next wave.", "solace": "Then he sits down next to you in the dirt. He holds your hand. It’s not much [solace], but it’s all there is."});OWN.anomaly='But the frost has gone on dripping, and it has produced an [anomaly]. It’s a cow. We have checked. There’s no grass.';OWN.harbinger='My mother says that I’m a [harbinger]. She means that when people see me, they know that something terrible is on its way.';delete OWN.disparage;
Object.assign(OWN,{"attrition": "I went to Odin and explained [attrition] to him. “You wear each other down, a little every day, until one side has nothing left.”", "exhaustive": "The giant’s answers were [exhaustive]. He gave the whole answer, and then he gave the exceptions.", "persuasive": "“I was extremely [persuasive].” “What did he say?” “He said no.” “Then you weren’t.”", "subterfuge": "“Is that what you call subterfuge?” “It’s one kind. The name was [subterfuge], and so was the snake.”", "regimen": "“What’s the daily [regimen]?” “Get up at dawn. Put on your armor. Go out into the yard and kill each other. Lunch.”", "simulate": "“Does it hurt?” “Yes. We used to [simulate] it, with wooden swords. Everybody got lazy.”", "coveted": "“It’s the most [coveted] bench in the nine worlds. Sick men have asked a friend to put a spear in them, so that it would count.”", "complacent": "“Nobody’s killed me since the spring. Do I still have to practice?” “We had somebody who got [complacent] like that.”", "wistful": "I’ve seen [wistful]. It’s what people’s faces do when they’ve more or less got over something.", "impetuous": "And while I was still talking, he took it off and held it out to me. I’ve called him [impetuous] for years, and he’s always laughed.", "renounce": "I [renounce] it here, in front of all of you, so that it has no hold on anybody.", "rudimentary": "Everything is [rudimentary]. There’s a fire in the middle of the floor and a hole in the roof, and the smoke makes up its own mind.", "valor": "“You were hiding behind a cart, and then you ran back for your brother. We were watching. [Valor] isn’t the same as not being scared.”", "hierarchy": "It’s called a [hierarchy]. The girl says that it’s like a ladder, only everybody has to stay on his own rung.", "vulnerable": "“You’ll be standing in front of him, completely [vulnerable], with nothing in your hand.”"});
Object.assign(OWN,{"diplomatic": "He was as [diplomatic] as he knew how to be. “That’s very kind,” he said. “Yes. You take them.”", "misconstrue": "He looked at the queen, with the belt in her hands, and he thought that she’d kept him talking until they were ready. He had [misconstrued] the whole thing."});
Object.assign(OWN,{"solidarity": "They held hands all the way up the hill. The guards told them to let go, and all fourteen seemed to have gone deaf. She had never seen [solidarity] before.", "aberration": "They said that he was an [aberration]. Ariadne asked her nurse what that was. “It’s a thing that isn’t supposed to happen,” said the nurse.", "incarcerate": "“You want to [incarcerate] him,” said Daedalus. “I want him to have a house,” said the king. “I want it to be very hard to find the door.”", "potent": "It was the most [potent] thing that she’d ever made. If you rubbed it on your skin, you couldn’t be cut or burned, for one day.", "allegiance": "He was her father and he was her king. She had given him her [allegiance] before she could talk, and she’d never once taken it out to look at it.", "incumbent": "Pelias wasn’t the legitimate king of Iolcus. He was the [incumbent] one. He had taken the throne twenty years ago, and he’d gotten comfortable."});
export const NEAR=`preemptive prescient premeditated predetermined impetuous prudent abrupt
innocuous docile benevolent negligible insignificant tranquil unobtrusive discreet
stigma prejudice bias disdain scorn antipathy affliction qualm remorse resentment grievance
disproportionate exorbitant superfluous arbitrary inadequate prodigious preposterous incongruous abundant inconceivable
imperceptible subtle negligible insignificant latent unobtrusive intangible clandestine covert implicit ethereal tenuous discreet oblique
wary meticulous circumspect prudent apprehensive vigilant skeptical discreet susceptible scrupulous tentative discerning pragmatic
deceptive spurious treacherous ostensible ulterior ambiguous contrived covert insidious evasive superficial precarious
integrity fidelity valor conviction allegiance moderation resolve solidarity
foreshadow allude surmise speculate precipitate divulge disclose
comprehensive exhaustive rigorous meticulous eclectic scrupulous exacting intricate
invincible impervious immune omnipotent insurmountable resilient relentless inexorable formidable indisputable unattainable tenacious impenetrable inevitable
scapegoat perpetrator proxy pretext liability antagonist culprit
aghast indignant inconsolable apprehensive disoriented bereft desolate
subtle implicit oblique discreet unobtrusive ingenious latent covert superficial peripheral
bleak austere stark squalid solemn abysmal dire inhospitable ominous impoverished harrowing desolate dilapidated turbulent
apprehend ensnare confine incarcerate restrain interrogate thwart stymie immobilize subdue incriminate deter
ensnare restrain
degrade admonish
validate fortify
dilapidated impoverished
impoverished displaced
stark solemn genuine rigorous
gracious cordial discreet
idyllic secluded opulent
unobtrusive inert docile solitary secluded latent
clamor ridicule
mutiny resentment antipathy
nostalgia affliction
elucidate scrutinize speculate contemplate
admonish interrogate
reinstate reconcile revert
entrust divulge disclose concede forfeit
barbaric pernicious belligerent
pseudonym euphemism facade subterfuge ruse pretext illusion proxy
antidote solace reprieve sustenance redress restitution
mutiny dissent sabotage discord rupture skirmish faction coalition acrimony
nostalgia remorse lament foreboding solace qualm anguish
dilemma paradox enigma dichotomy ultimatum liability stalemate ordeal
clamor discord acclaim lament cataclysm skirmish
barbaric callous ruthless malevolent abhorrent abysmal vindictive treacherous misanthropic harrowing rudimentary excruciating
immune impervious impenetrable resilient indifferent
ethereal tenuous ephemeral transient intangible buoyant
susceptible vulnerable gullible credulous naive precarious
stark austere desolate candid overt conspicuous harrowing dire terse literal inhospitable indisputable
idyllic tranquil coveted
gracious cordial benevolent magnanimous altruistic diplomatic
impoverished frugal desolate bereft emaciated squalid
dilapidated squalid abysmal desolate rudimentary precarious
unobtrusive discreet insignificant reticent covert clandestine negligible aloof oblique
ensnare beguile entice dupe confine immobilize exploit incriminate incarcerate
entrust bestow allocate relinquish
degrade disparage demoralize diminish undermine debilitate subjugate
revert deviate regenerate rejuvenate recant retract rescind
elucidate divulge disclose substantiate decipher corroborate validate allude
admonish disparage denounce implore repudiate
restrain confine immobilize impede stymie repress thwart subdue incarcerate deter withhold preclude
preclude avert circumvent impede deter stymie counteract thwart
reinstate salvage rejuvenate regenerate replenish vindicate exonerate rectify bestow
validate corroborate substantiate ratify vindicate exonerate condone
naive credulous gullible
bias prejudice
perpetrator culprit antagonist
precipitate abrupt impetuous audacious
dichotomy disparity
discord rupture skirmish grievance resentment
anguish ordeal remorse affliction
compel extort coerce obligate
invoke evoke implore
intervene encroach negotiate reconcile
mobilize animate instigate
deliberate speculate scrutinize
adjudicate negotiate reconcile
dire abysmal formidable daunting imminent
rousing eloquent persuasive vehement
genuine legitimate candid
credible legitimate persuasive feasible
overt candid indisputable
facade duplicity euphemism verisimilitude
unanimous indisputable homogeneous
petulant indignant obstinate belligerent
jubilant sanguine buoyant
pious conscientious solemn
mitigate rectify counteract
abstain renounce relinquish
proxy advocate
precedent predecessor harbinger
catalyst inception
empathy intuition
mutual complementary
rigorous austere
discord acrimony contentious
adjudicate deliberate contemplate
frivolous superficial insignificant negligible superfluous
obligate compel coerce
unanimous consensus solidarity mutual reciprocal
ephemeral transient
legacy heirloom posterity lineage
rigorous exacting strenuous arduous meticulous exhaustive scrupulous
qualm apprehensive foreboding remorse
affront ridicule scorn
abstain withhold
undermine sabotage debilitate subvert demoralize thwart
intervene negotiate
proxy intermediary
anguish affliction lament inconsolable
dire ominous harrowing foreboding
empathy benevolent
magnanimous benevolent altruistic
facade pretext illusion subterfuge ruse
overt conspicuous
credible plausible genuine
jubilant exuberant
acquit exonerate vindicate
retaliate retribution
mitigate ameliorate diminish abate
pious scrupulous
precipitate impetuous spontaneous
incentive catalyst
petulant contentious
hoard accumulate
dwindle diminish abate
denounce disparage repudiate refute
recalcitrant obstinate dogmatic tenacious
malevolent abhorrent ruthless treacherous
duplicity ruse subterfuge pretext
fidelity allegiance solidarity
acrimony antipathy resentment grievance
inexorable relentless inevitable irrevocable
enigma paradox irony
scrupulous conscientious meticulous exacting circumspect
inadequate negligible paucity
disclose divulge denounce
impersonate mimic simulate
contemplate scrutinize speculate
devise fabricate improvise
subjugate subdue oust
interrogate probe elicit scrutinize
succumb concede relinquish forfeit
apprehensive foreboding ominous
intuition perception prescient
visceral innate vehement
heirloom lineage posterity
prestige acclaim
indigenous innate
refute retract recant repudiate
substantiate corroborate vindicate
unwitting inadvertent oblivious
unattainable insurmountable inconceivable
bereft inconsolable desolate
conviction resolve
debilitate exacerbate
spurious ulterior treacherous
terse taciturn reticent
adhere conform converge
negligible insignificant superficial tenuous
inexplicable inconceivable preposterous incongruous
tenacious resolve
placate reconcile compensate indulge
deviate renege
rescind retract renege relinquish concede
scorn antipathy disparage misanthropic
provoke instigate coerce animate indignant
impede stymie thwart sabotage confine
lament inconsolable desolate grievance
discreet reticent aloof solitary
ruse illusion loophole feign sabotage
turbulent ominous disconcerting
restitution redress retribution
amplify exaggerate perpetuate distort
adept ingenious eloquent sophisticated intricate
opulent ornamental exorbitant superfluous
arduous formidable
belligerent indignant
tentative ambiguous contingent skeptical
transient tenuous
tranquil composure dormant
incompatible incongruous
audacious presumptuous irreverent
prudent meticulous frugal discreet
plausible verisimilitude feasible
irrevocable perpetual
expedite momentum outstrip
mimic feign exploit
idealize exaggerate distort underestimate
indulge entice
oblivious inadvertent
dissent antipathy grievance
evoke animate rejuvenate
perception illusion verisimilitude
futile inconceivable
diminish underestimate disparage
evade deviate
candid divulge concede
desolate inhospitable solitary
implore entice
oust thwart subdue
repress confine subdue withhold thwart conceal evade
clandestine discreet evasive latent
resentment grievance antipathy disdain scorn
incite instigate provoke animate
gullible oblivious
inevitable irrevocable imminent
foster cultivate indulge advocate
stalemate dormant
protracted perpetual relentless
cataclysm sabotage retribution
volatile turbulent belligerent abrupt
omnipotent formidable
equitable impartial
paramount indispensable
advocate proponent patron intermediary
pragmatic feasible prudent frugal
sanctuary reprieve
ostracize confine disparage ridicule
resilient tenacious impervious buoyant relentless
vindictive belligerent misanthropic
rationalize fabricate improvise feign distort
incriminate disparage
exonerate vindicate rescind
ostentatious opulent ornamental sophisticated superficial
ridicule disdain scorn disparage
artisan adept
immobilize confine stymie impede stymie repress
surveillance perception
contrived preposterous incongruous
evasive reticent aloof deviate ambiguous
latent dormant
exuberant buoyant
profusion abundant
abundant exorbitant opulent superfluous
negotiate reconcile stipulate concede compensate
cyclical perpetual
withhold conceal confine
ultimatum grievance
primordial perpetual
homogeneous intricate
spontaneous inadvertent abrupt inexplicable
predecessor progeny
vigilant meticulous skeptical
decisive irrevocable
prevail outstrip subdue oust
arbitrary ambiguous tentative
allocate compensate
fabricate exaggerate feign
scrutinize meticulous
mercenary frugal
restitution redress retribution reprieve
benevolent altruistic
defiant belligerent
recant rescind renege relinquish
repercussion retribution
inquisitive skeptical
affliction grievance cataclysm
solace reprieve sanctuary
unleash provoke incite instigate
pernicious vindictive
saturate permeate encompass
figurative ambiguous
eradicate dismantle sabotage
inert dormant inanimate latent
precarious tenuous tentative volatile
anomaly incongruous
resourceful ingenious adept pragmatic
encompass confine demarcate
bestow relinquish compensate allocate
sentient animate
innate spontaneous latent
elude evade outstrip thwart evasive
impending imminent ominous inevitable
harbinger predecessor
excruciating arduous formidable
distinctive incongruous
reciprocal equitable
ratify stipulate
accommodate indulge placate reconcile
infiltrate sabotage permeate
erudite sophisticated ingenious eloquent adept
premeditated contrived meticulous
callous vindictive misanthropic indifferent aloof
disseminate divulge perpetuate
extort coerce exploit
covert clandestine discreet latent evasive
persuasive eloquent plausible
subterfuge ruse illusion loophole sabotage
abscond elude evade
monopolize exploit withhold
profound intricate excruciating
intangible tenuous latent
discerning adept meticulous prudent
irreversible irrevocable inevitable perpetual
solemn ominous
austere frugal desolate
ordeal affliction cataclysm
transcend outstrip elude
arcane esoteric inexplicable ambiguous intricate
decipher scrutinize
stoic reticent resilient aloof tenacious indifferent composure
allude evoke divulge surmise
exhaustive meticulous
rhetorical figurative
confound stymie thwart
surmise speculate
valor resolve
complacent oblivious
simulate mimic feign fabricate
flamboyant ostentatious exuberant opulent ornamental
wistful inconsolable
indifferent impartial impervious oblivious
infatuated gullible
impetuous spontaneous audacious abrupt volatile
languish diminish
renounce relinquish rescind recant renege concede
vulnerable precarious gullible
shortsighted oblivious impetuous
rudimentary superficial primordial
egalitarian equitable impartial
lineage progeny predecessor
acute excruciating
insidious pernicious covert latent
petrify immobilize daunting
oblique evasive ambiguous peripheral
circumspect prudent discreet meticulous vigilant
avert thwart evade circumvent divert
daunting formidable arduous ominous disconcerting
incur provoke
atone rectify restitution compensate redress remorse
predetermined premeditated inevitable irrevocable
circumvent evade elude avert
rectify atone compensate ameliorate redress
docile subservient tranquil
acclaim merit
delusion illusion
overreach presumptuous audacious
abysmal squalid
antagonist belligerent
prodigious formidable profusion exorbitant
culpable incriminate
remorse lament atone
impenetrable impervious
regenerate rejuvenate replenish
exacerbate amplify provoke
counteract thwart impede ameliorate
ravage sabotage cataclysm dismantle
squalid abysmal desolate
divert deviate avert
menial rudimentary
unorthodox incongruous distinctive
disperse disseminate
accumulate saturate
dupe feign subterfuge ruse gullible exploit
diplomatic discreet placate
misconstrue distort
peripheral superficial negligible
buttress fortify
strenuous arduous
credulous gullible
corrosive pernicious
ameliorate rectify
ambivalent ambiguous tentative
contentious belligerent volatile
warranted equitable
prejudice antipathy
beguile dupe
apprehensive disconcerting
abate diminish alleviate wane
secluded covert
aberration incongruous
avarice covet mercenary
forfeit relinquish concede
convoluted sophisticated
abhorrent abysmal
incarcerate immobilize repress
treacherous insidious precarious
expedient prudent
ruthless relentless
deter thwart impede avert
legitimate warranted
negligence omission
solidarity allegiance consensus
incumbent predecessor
eclectic
pretext subterfuge ruse ostensible
venture
complementary compatible reciprocal
voracious
emaciated
prescient
probe scrutinize
allegiance solidarity
insurmountable formidable daunting futile
potent
subvert sabotage undermine
implicit latent
elicit evoke provoke
repudiate renounce rescind recant repress
opportunistic exploit mercenary
irreparable irreversible irrevocable
estranged isolated ostracize
vehement ardent`.split('\n').map(l=>l.split(' '));
export const D=lines.map(({w,id,l})=>{l=(OWN[w]?.replace('[','\u0001').replace(']','\u0002'))??l.replace(/^(Kleo|Dromas): /,'').replace(/^[A-Z’]+: /,'').replace(/^\([^)]*\) /,'');
 l=l.replace(/ ?(Kleo|Dromas|LOKI|THOR|THRYM|SISTER|ATHENA|ORESTES|APOLLO|FURIES|POTTER): /g,' ');
 if(l.indexOf('”')>=0&&(l.indexOf('“')<0||l.indexOf('”')<l.indexOf('“')))l='“'+l;if(l.lastIndexOf('“')>l.lastIndexOf('”'))l+='”';
 l=l.replace('\u0001','<u>').replace('\u0002','</u>');const[say,k,def,root]=A[w];return[w,id,say,k,def,root,l,F[w].t,F[w].o,F[w].y,F[w].x!=null?+F[w].x:0]});
// for a form row the answer is the first listed option
for(const r of D){const f=F[r[0]];if(f.x!=null){const i=f.o.findIndex(x=>x.startsWith(r[0].slice(0,5)));if(i<0)throw r[0];r[10]=f.o[i];r[8]=f.o.filter((_,j)=>j!==i)}else r[10]=r[0]}
