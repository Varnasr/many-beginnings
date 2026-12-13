import {getStore} from '@netlify/blobs';
import publishedSlugs from '../essay-rating-slugs.json' with {type:'json'};
import {handleRating} from '../essay-rating-core.mjs';

const slugs=new Set(publishedSlugs);
export default request=>handleRating(request,getStore({name:'many-beginnings-essay-ratings',consistency:'strong'}),slugs);
