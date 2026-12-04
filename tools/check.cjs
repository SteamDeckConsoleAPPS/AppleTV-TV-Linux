'use strict';
const fs=require('node:fs');const path=require('node:path');const {spawnSync}=require('node:child_process');
function check(directory){for(const item of fs.readdirSync(directory,{withFileTypes:true})){
 const name=path.join(directory,item.name);if(item.isDirectory())check(name);
 else if(item.isFile()&&name.endsWith('.cjs')){const result=spawnSync(process.execPath,['--check',name],{stdio:'inherit'});if(result.status!==0)process.exit(1);}
}}
for(const directory of ['src','tools','test'])check(directory);
