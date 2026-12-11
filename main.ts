f=require('fs'),d=f.readdirSync('/input')[0],f.writeFileSync('/output/'+d.slice(0,-2)+'out',f.readFileSync('/input/'+d,'utf8').replace(/.*\n/,'').replace(/(.)\1*/g,a=>a.length+a[0]))
