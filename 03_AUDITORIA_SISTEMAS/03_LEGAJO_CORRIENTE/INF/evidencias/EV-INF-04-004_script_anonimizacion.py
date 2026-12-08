import sys, os
BS = chr(92)
lab = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'apps'))
user = os.environ.get('USERNAME', 'Windows 11')
p = sys.argv[1]
t = open(p, encoding='utf8').read()
for v in (lab.replace(BS, BS + BS), lab, lab.replace(BS, '/')):
    t = t.replace(v.replace(user, '[usuario-local]'), '<ketanolab-apps>').replace(v, '<ketanolab-apps>')
open(p, 'w', encoding='utf8', newline='\n').write(t)
