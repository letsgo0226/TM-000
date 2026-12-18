"use strict";
const solve=(rows,budget)=>{let best=Infinity,out=[];for(const [id,cost,consent,rights,nonviolent,loss] of rows){if(cost>budget||!consent||!rights||!nonviolent)continue;let v=Math.max(...loss);if(v<best){best=v;out=[]}if(v===best)out.push(id)}return out.sort()};
module.exports=solve;
