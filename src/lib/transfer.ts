import {schema} from "./profile";
export const draftKey="digital-resume:profile-transfer:v1";
export function transferProfile(profile:unknown){
 const p=schema.parse(profile),json=JSON.stringify(p);
 if(new TextEncoder().encode(json).length>262144)throw Error("Profile exceeds 256 KiB.");
 sessionStorage.setItem(draftKey,json);
}
export function consumeProfile(){
 const value=sessionStorage.getItem(draftKey);
 if(value===null)return null;
 sessionStorage.removeItem(draftKey);
 if(new TextEncoder().encode(value).length>262144)throw Error("Profile exceeds 256 KiB.");
 return schema.parse(JSON.parse(value));
}
