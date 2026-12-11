import { getStore } from '@netlify/blobs';
import artwork from '../../artwork.json' with { type: 'json' };
import {handleApplause} from '../applause-core.mjs';

const slugs=new Set(Object.keys(artwork.essays));
export default request => handleApplause(request, getStore({name:'many-beginnings-applause',consistency:'strong'}), slugs);
