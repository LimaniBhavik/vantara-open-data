"""Original field-guide silhouettes. Decorative, not diagnostic illustrations."""
from html import escape
import re,random

def drawing(slug, name, icon):
    rng=random.Random(slug)
    n=name.lower()
    def has(expr):return bool(re.search(expr,n))
    bird=icon=='🐦'
    reptile=icon=='🦎' and 'possum' not in n
    shell=reptile and has("turtle|tortoise|terrapin|slider|arrau|mata mata")
    croc=reptile and has('crocodile$|gharial$|alligator$|caiman$')
    serpent=reptile and not shell and not croc and has('snake|adder|viper|boa$|python|anaconda|ampalagua|cobra|trinket|krait|mamba|sidewinder|racer|taipan|keelback|dormilona|copperhead|boomslang|bushmaster|lancehead|constrictor|bushmaker')
    elephant=has('elephant')
    primate=has('monkey|baboon|capuchin|ape$|tamarin|marmoset|lemur|macaque|gibbon|orangutan|gorilla|chimpanzee|langur|bonobo|g[u]?enon|mangabey|saki$|loris|siamang|vervet|colobus|howler|uacari|mandrill|talapoin')
    horn=has('oryx|deer|gazelle|antelope|impala|buffalo|bison|ibex|eland|kudu|blackbuck|mouflon|nilgai|addax|wildebeest|chinkara|tahr|springbok|bongo|blesbok|zebu|sheep')
    long=has('giraffe')
    color=rng.choice(['#b56a38','#945641','#ab753e','#956948'])
    if bird or reptile:color=rng.choice(['#288174','#40769b','#629349','#99613f'])
    for key,v in [('red|scarlet|crab','#bc5032'),('yellow|golden','#dd982a'),('green','#518752'),('blue','#376d9a'),('black|crow|gorilla|bear|penguin','#344348'),('white|snowy','#efe8d4'),('grey|gray|seal|elephant|rhino','#788987'),('tiger$|leopard$|jaguar$|cheetah$|giraffe','#da9039')]:
        if has(key):color=v
    ink='#173c38'
    light='#fae5b8'
    def path(d,c=color):return f'<path fill="{c}" d="{d}"/>'
    def line(d,w=5,c=ink):return f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round"/>'
    def oval(x,y,w,h,c=color):return f'<ellipse cx="{x}" cy="{y}" rx="{w}" ry="{h}" fill="{c}"/>'
    def group(cls,content):return f'<g class="{cls}">{content}</g>'
    def eye(x,y):return oval(x,y,4,4,ink)+oval(x+1,y-1,1.3,1.3,'white')
    def spots(x,y,num):
        return ''.join(oval(x+rng.randint(-39,39),y+rng.randint(-13,13),3,2,ink) for _ in range(num))
    if has('tiger$'):color='#d9852f'
    if has('polar bear|snowy owl|siberian crane'):color='#fffbeb'
    if has('zebra'):color='#f6f1e0'
    if serpent:
        coils='M46 153Q153 172 181 144C199 123 80 113 95 139C113 170 231 152 210 117Q175 61 226 66'
        art=group('sway',line(coils,22,color)+f'<g stroke-dasharray="3 {rng.randint(10,19)}">'+line(coils,18,'#173c3877')+'</g>'+oval(231,67,20,12)+eye(238,63)+group('flick',line('M250 69h19l6 -4M269 69l6 4',2,'#ca4937')))
        if has('cobra'):art=oval(207,95,23,35,color)+oval(207,95,13,23,light)+art
        if has('rattlesnake'):art+=line('M48 153l-19 -10',8,light)+line('M40 144l-3 7M34 141l-3 6',2)
    elif bird:
        tall=has('flamingo|crane|heron|stork|ostrich|emu')
        beak=has('toucan|hornbill|pelican')
        parrot=has('macaw|cockatoo|parrot|lorikeet|parakeet|amazon')
        y=53 if tall else 84
        art=line('M143 125l-5 37h13M165 128l4 34h12',4)
        art+=group('tail',path('M132 106L39 151L57 129L34 128L121 89Z',ink))
        art+=oval(148,109,53,33)+line(f'M177 109Q201 92 194 {y}',26,color)
        bill='q44 -3 26 26q-7 -15 -26 -8Z' if parrot else ('q77 -12 54 24l-54 -7Z' if beak else f'l{50 if tall else 29} 10 -29 4Z')
        art+=group('nod',oval(199,y,25,24)+path(f'M219 {y-6}'+bill,'#eea83c')+eye(205,y-4))
        if has('owl'):
            art+=oval(197,y,21,19,light)+oval(187,y,8,8,'#f7bd50')+oval(207,y,8,8,'#f7bd50')+eye(187,y)+eye(207,y)+path(f'M193 {y+3}h8l-4 9Z',ink)
        if has('cockatoo|crested|hoopoe'):
            art+=path(f'M186 {y-15}l-14 -24 16 12 -3 -13 22 23Z','#ffbf40')
        art+=group('wing',path('M166 101Q142 70 72 106Q88 115 112 113L93 123Q149 141 166 101',ink)+line('M151 103Q123 114 105 107',4,light))
    elif has('snail'):
        art=oval(150,150,83,12)+group('nod',line('M204 148l12 -38m0 6l14 -19m-14 19l-7 -20',6,color)+eye(230,97)+eye(209,96))+oval(140,110,50,46,'#b76639')+line('M162 149C80 133 129 38 169 101C195 141 108 144 135 103Q149 88 154 111',7,light)
    elif has('crab|birdeater'):
        art=''
        for side in [-1,1]:
            legs=''.join(line(f'M150 119L{150+side*(57+i*9)} {75+i*18}l{side*20} 36',6,color) for i in range(4))
            if 'crab' in n:legs+=line(f'M150 120l{side*82} -47',9,color)+path(f'M{150+side*82} 77q-31 -5 -16 -35l16 22 14 -24q18 37 -14 37')
            art+=group('step' if side==1 else 'back',legs)
        art+=oval(150,114,50,34)+eye(134,98)+eye(166,98)
    elif has('seal$'):
        art=path('M55 148Q140 136 186 68Q226 43 226 89Q220 174 55 148')+oval(214,69,28,22)+oval(238,74,13,9,light)+eye(223,63)
        art+=oval(246,71,5,3,ink)+line('M235 76l18 6M234 78l12 10',1.5,ink)
        art+=group('wing',path('M177 109Q169 160 118 162L157 104Z',ink))+group('tail',path('M85 147L38 117Q18 147 85 147',ink))
    else:
        low=reptile or icon=='🐸'
        hop=has('wallaby|kangaroo|pademelon|hare')
        y=128 if low else 99
        h=18 if low else 31
        art=''
        if not shell and not elephant and not has('bear|rhino|hippo|gorilla|chimpanzee|gibbon|orangutan|bonobo|sloth'):
            tail=f'M105 {y}Q44 {y+42} 27 {y-8}' if not primate else 'M109 96C24 172 18 35 67 49Q87 59 65 71'
            art+=group('tail',line(tail,10 if not low else 14,color))
        for far in [True,False]:
            if not far:
                art+=oval(146,y,65,h)
                if has('tiger$|zebra|banded|striped'):
                    art+=''.join(path(f'M{x} {y-h+5}l10 1 -6 {rng.randint(15,29)}Z',ink) for x in range(112,189,15))
                elif has('spot|leopard|jaguar|cheetah|giraffe|ocelot|gecko|salamander|monitor'):art+=spots(148,y,21)
            for rear in [True,False]:
                x=(110 if rear else 183)+(9 if far else -5)
                leg=f'M{x} {y+6}l{-12 if rear else 6} {(158-y)//2}L{x} 158h9'
                art+=group('back' if rear==far else 'step',line(leg,9 if low else (20 if elephant or hop and rear else 14),ink if far else color))
        if shell:
            art+=path('M77 135Q95 33 177 86Q198 96 206 135Z','#476644')+line('M79 134H207M123 85l-7 26 23 20 25 -24 -13 -25M116 111l-25 4M164 107l28 4',4,'#caba73')
        if hop:art+=oval(113,108,24,35)
        hy=116 if low else (37 if long else 76)
        art+=line(f'M187 {y}L213 {hy}',17 if low or long else 30,color)
        head=oval(220,hy,20 if low else 26,13 if low else 24)
        if elephant:
            head+=oval(197,79,22,28,'#546e6d')+group('trunk',line('M239 76Q236 165 265 122',13,color))+path('M227 91q15 14 29 6q-9 14 -29 4Z',light)
        elif low:
            if has('chameleon'):head+=oval(227,112,10,10,light)
            if has('frilled'):head=oval(202,114,14,37,'#af6032')+head
            if croc:head+=path('M225 111l48 8 3 8h-57Z')
        elif primate:
            head+=oval(203,74,11,11)+oval(226,79,17,16,light)
        else:
            if has('lion$'):head=oval(210,76,36,36,'#844224')+head
            head+=path(f'M201 {hy-11}l1 -23 18 16Z')+oval(240,hy+7,15,10,light)+oval(249,hy+3,5,4,ink)
            if has('tiger$|cat$|leopard$|lion$|jaguar$|cheetah$|lynx$|ocelot$'):
                head+=line('M238 85l23 -3M237 87l24 3M236 89l18 7',1,ink)
            if has('tiger$'):
                head+=path('M199 69l17 4 -16 2ZM202 83l14 -4 -11 10ZM216 53l5 12 2 -13Z',ink)
            if hop:head+=oval(215,46,6,20)+oval(215,46,3,15,light)
            if has('bear'):head+=oval(203,55,10,10)+oval(203,55,5,5,ink)
            if horn or long:head+=line(f'M217 {hy-17}l-8 {-15 if long else -34}M226 {hy-17}l3 {-15 if long else -34}',5)
            if has('rhino'):head+=path('M238 76l15 -24 -2 25Z',light)
        art+=group('nod',head+eye(228,hy-4))
    tempo=rng.choice(['swift','steady','calm'])
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 190" role="img" aria-label="{escape(name)} stylised illustration" class="wildlife {tempo}">
    <rect width="300" height="190" rx="18" fill="#dcead9"/>
    <circle cx="{rng.randint(58,228)}" cy="63" r="42" fill="#fff2c8"/>
    <path d="M0 110Q77 69 164 114T300 88V178Q300 190 285 190H15Q0 190 0 175Z" fill="#adcbb1"/>
    <path d="M0 153Q106 126 300 147V175Q300 190 285 190H15Q0 190 0 175Z" fill="#76ad98"/>
    {oval(150,163,104,7,'#447967')}<g class="stride">{art}</g></svg>'''
