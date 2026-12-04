const n=["primary","success","warning","danger"];function r(a){let e=0;for(let t=0;t<a.length;t++)e=(e<<5)-e+a.charCodeAt(t);return n[Math.abs(e)%n.length]}export{r as g};
