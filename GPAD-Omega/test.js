const assert=require("node:assert/strict");
const solve=require("./model");
for(let b=0;b<4;b++)for(let mask=0;mask<64;mask++){
 const rows=[["A",1,!!(mask&1),!!(mask&2),!!(mask&4),[2,4]],["B",2,!!(mask&8),!!(mask&16),!!(mask&32),[3,3]]];
 const expected=b>=2&&(mask&56)===56?["B"]:b>=1&&(mask&7)===7?["A"]:[];
 assert.deepEqual(solve(rows,b),expected);
}
console.log("256 synthetic cases passed");
