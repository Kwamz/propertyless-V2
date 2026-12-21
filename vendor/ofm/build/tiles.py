import math, json, sys
def t(lat, lng, z):
    n = 2**z; x = int((lng+180)/360*n); r = math.radians(lat)
    y = int((1-math.log(math.tan(r)+1/math.cos(r))/math.pi)/2*n); return x, y
def box(s,w,n,e,z):
    x0,y0=t(n,w,z); x1,y1=t(s,e,z)
    return [(z,x,y) for x in range(x0,x1+1) for y in range(y0,y1+1)]
GH=(4.6,-3.4,11.3,1.3); ACC=(5.45,-0.47,5.82,0.07); KUM=(6.60,-1.72,6.78,-1.52)
out=[]
for z in range(0,9): out+=box(*GH,z)
for z in range(9,15): out+=box(*ACC,z)+box(*KUM,z)
out=sorted(set(out)); json.dump(out,open('list.json','w')); print(len(out), {z:sum(1 for a in out if a[0]==z) for z in range(15)})
