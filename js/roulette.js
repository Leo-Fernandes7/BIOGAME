const Roulette={a:0,on:false,th:[],
init(c){this.c=c;this.th=Quiz.eligible();this.draw()},
draw(){const c=this.c,x=c.getContext("2d"),R=c.width/2,n=this.th.length;x.clearRect(0,0,c.width,c.height);
 if(!n){x.fillStyle="#fff";x.textAlign="center";x.font="15px sans-serif";x.fillText("Nenhum tema com 10+ questões",R,R);return}
 const s=2*Math.PI/n,col=["#7047EB","#20C997","#318CE7","#4b2fb5"];
 this.th.forEach((t,i)=>{x.beginPath();x.moveTo(R,R);x.arc(R,R,R-4,this.a+i*s,this.a+(i+1)*s);x.fillStyle=col[i%4];x.fill();x.strokeStyle="#171329";x.stroke();
 x.save();x.translate(R,R);x.rotate(this.a+(i+.5)*s);x.fillStyle="#fff";x.textAlign="right";const lb=t.short||t.name;let z=13;x.font="bold 13px sans-serif";while(z>9&&x.measureText(lb).width>R-16-32){z--;x.font="bold "+z+"px sans-serif"}x.fillText(lb,R-16,4);x.restore()});x.beginPath();x.arc(R,R,26,0,7);x.fillStyle="#171329";x.fill();x.strokeStyle="#7047EB";x.lineWidth=4;x.stroke();x.lineWidth=1},
spin(done){if(this.on||!this.th.length){if(!this.th.length)alert("Nenhum tema possui 10 questões cadastradas ainda.");return}
 this.on=true;const a0=this.a,tot=Math.PI*2*(5+Math.random()*3)+Math.random()*6.28,t0=performance.now(),D=4500;
 const f=now=>{const p=Math.min((now-t0)/D,1);this.a=a0+tot*(1-Math.pow(1-p,3));this.draw();
 if(p<1)return requestAnimationFrame(f);this.on=false;const s=2*Math.PI/this.th.length,m=((1.5*Math.PI-this.a)%(2*Math.PI)+2*Math.PI)%(2*Math.PI);done(this.th[Math.floor(m/s)%this.th.length])};
 requestAnimationFrame(f)}};
