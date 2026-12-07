import { z } from "zod";
const id=z.string().regex(/^[a-z][a-z0-9-]*$/);
const url=z.string().url().refine(v=>new URL(v).protocol==="https:","Use HTTPS links.");
const skills=z.array(z.string().trim().min(1)).min(1);
export const schema=z.object({
  name:z.string().trim().min(1),headline:z.string().trim().min(1),focus:z.string().trim().min(1),
  intro:z.string().trim().min(1),location:z.string().trim().min(1),
  focusAreas:z.array(z.string().trim().min(1)).min(1),
  links:z.array(z.object({label:z.string().min(1),url})),
  education:z.array(z.object({degree:z.string().min(1),institution:z.string().min(1),detail:z.string().min(1)})),
  experience:z.array(z.object({id,role:z.string().min(1),organisation:z.string().min(1),period:z.string().min(1),summary:z.string().min(1),skills})),
  projects:z.array(z.object({id,title:z.string().min(1),category:z.string().min(1),description:z.string().min(1),url,skills,caseStudy:z.object({problem:z.string().min(1),approach:z.string().min(1),outcome:z.string().min(1)}).optional()})),
  awards:z.array(z.object({title:z.string().min(1),detail:z.string().min(1)})).default([]),
  research:z.array(z.object({title:z.string().min(1),description:z.string().min(1)}))
}).superRefine((p,ctx)=>{
  const ids=[...p.experience,...p.projects].map(x=>x.id);
  if(new Set(ids).size!==ids.length)ctx.addIssue({code:"custom",message:"Experience and project IDs must be unique."});
});
