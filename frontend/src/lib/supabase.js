import { createClient } from '@supabase/supabase-js';
const url=import.meta.env.VITE_SUPABASE_URL;
const key=import.meta.env.VITE_SUPABASE_ANON_KEY;
export const supabase=url&&key?createClient(url,key,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}}):null;
export const ADMIN_EMAIL='gracejana123@gmail.com';
export async function uploadSiteImage(file,folder='uploads'){
 if(!supabase)throw new Error('Supabase is not configured.');
 if(!file||!file.type?.startsWith('image/'))throw new Error('Choose an image file.');
 if(file.size>12*1024*1024)throw new Error('Images must be smaller than 12 MB.');
 const ext=(file.name.split('.').pop()||'jpg').replace(/[^a-z0-9]/gi,'').toLowerCase();
 const path=`${folder}/${crypto.randomUUID()}.${ext}`;
 const {error}=await supabase.storage.from('site-media').upload(path,file,{cacheControl:'3600',upsert:false});
 if(error)throw error;
 return supabase.storage.from('site-media').getPublicUrl(path).data.publicUrl;
}