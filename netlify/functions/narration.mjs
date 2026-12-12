import {getStore} from '@netlify/blobs';
import entries from '../../narration-assets/hosted.json' with {type:'json'};
import {serveNarration} from '../narration-core.mjs';

const recordings=new Map(Object.values(entries).map(asset=>[asset.key,asset]));
export const config={path:'/narration/:key'};
export default req=>serveNarration(req,getStore({name:'many-beginnings-narration',consistency:'strong'}),recordings);
