import {supabase} from './lib/supabase';

export async function fetchApi(endpoint,options={}){
 if(!supabase)throw new Error('Supabase is not configured. Check VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.');
 const method=(options.method||'GET').toUpperCase();
 const body=options.body?JSON.parse(options.body):{};
 const url=new URL(endpoint,'https://local.invalid');
 const cleanPath=url.pathname.startsWith('/api/')?url.pathname.slice(5):url.pathname.slice(1);
 const path=cleanPath.split('/').filter(Boolean);
 const [resource,id]=path;
 let query,result;
 if(resource==='products'){
  if(method==='GET'){query=supabase.from('products').select('*').order('created_at',{ascending:false});const category=url.searchParams.get('category'),search=url.searchParams.get('search');if(category&&category!=='All')query=query.eq('category',category);if(search)query=query.ilike('name',`%${search}%`);if(id)query=query.eq('id',id).single();result=await query;}
  else if(method==='POST')result=await supabase.from('products').insert([body]).select().single();
  else if(method==='PUT')result=await supabase.from('products').update(body).eq('id',id).select().single();
  else if(method==='DELETE')result=await supabase.from('products').delete().eq('id',id);
 }else if(resource==='gallery'){
  if(method==='GET')result=await supabase.from('gallery_projects').select('*').order('created_at',{ascending:false});
  else if(method==='POST')result=await supabase.from('gallery_projects').insert([body]).select().single();
  else if(method==='DELETE')result=await supabase.from('gallery_projects').delete().eq('id',id);
 }else if(resource==='settings'){
  if(method==='GET')result=await supabase.from('site_settings').select('*').eq('id',1).single();
  else if(method==='PUT')result=await supabase.from('site_settings').update(body).eq('id',1).select().single();
 }else if(resource==='enquiries'){
  if(method==='GET')result=await supabase.from('enquiries').select('*').order('created_at',{ascending:false});
  else if(method==='POST')result=await supabase.from('enquiries').insert([body]).select().single();
  else if(method==='PUT')result=await supabase.from('enquiries').update({status:body.status}).eq('id',id).select().single();
  else if(method==='DELETE')result=await supabase.from('enquiries').delete().eq('id',id);
 }else throw new Error('Unknown API endpoint: '+endpoint);
 if(!result)throw new Error('Unsupported request.');
 if(result.error)throw new Error(result.error.message);
 return result.data??null;
}
