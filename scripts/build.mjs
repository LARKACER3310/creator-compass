import {cp,rm} from 'node:fs/promises';
await rm('dist',{recursive:true,force:true}); await cp('site','dist',{recursive:true}); console.log('Built static site in dist/');
