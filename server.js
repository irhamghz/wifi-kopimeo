const express=require('express');
const cors=require('cors');
const axios=require('axios');

const app=express();

app.use(cors());

app.use(express.json());

app.use(express.static(__dirname));

function randomText(len){

let chars=
"ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

let out="";

for(
let i=0;
i<len;
i++
){

out+=chars[
Math.floor(
Math.random()
*chars.length
)];

}

return out;

}

app.post(
'/generate',
async(
req,
res
)=>{

let user=
randomText(5);

let pass=
randomText(5);

try{

await axios.put(

process.env.MIKROTIK_URL,

{

name:user,

password:pass,

"limit-uptime":
"30m"

},

{

auth:{

username:
process.env.MT_USER,

password:
process.env.MT_PASS

}

}

);

res.json({

user,
pass,

duration:
"30 Minutes"

});

}

catch(e){

res.json({

error:
e.message

});

}

}

);

const PORT=
process.env.PORT
||3000;

app.listen(
PORT,
()=>{

console.log(
"Server running"

);

});