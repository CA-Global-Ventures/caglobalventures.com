import {test} from "node:test";
import assert from "node:assert/strict";
import {DatabaseSync} from "node:sqlite";
import worker from "./worker-email.mjs";
function database(){
 const sql=new DatabaseSync(":memory:");
 const prepare=(query,params=[])=>{
   const args=params.map(p=>p instanceof ArrayBuffer?new Uint8Array(p):p);
   return {
     bind:(...values)=>prepare(query,values),
     all:async()=>({results:sql.prepare(query).all(...args)}),
     first:async()=>sql.prepare(query).get(...args)||null,
     run:async()=>({meta:sql.prepare(query).run(...args)})
   };
 };
 return {prepare,async batch(statements){sql.exec("BEGIN");try{const results=[];for(const s of statements)results.push(await s.run());sql.exec("COMMIT");return results;}catch(e){sql.exec("ROLLBACK");throw e;}}};
}

test("only successful contact and quote requests send fixed-recipient notifications", async () => {
  const sent=[];
  const jobs=[];
  const env={DB:database(),ADMIN_PASSWORD:"local-test-only-not-production",ASSETS:{fetch:()=>new Response("static")},ENQUIRY_EMAIL:{send:async m=>{sent.push(m);return {messageId:"mock"};}}};
  const origin="https://test.example";
  const send=async(path,obj,headers={})=>{
    const response=await worker.fetch(new Request(origin+path,{method:"POST",headers:{Origin:origin,"Content-Type":"application/json",...headers},body:JSON.stringify(obj)}),env,{waitUntil:p=>jobs.push(p)});
    await Promise.all(jobs.splice(0));
    return response;
  };
  const enquiry={name:"Example name",email:"sender@example.com",message:"Example enquiry",company:"Example company",country:"Sweden",phone:"+46 000"};
  assert.equal((await send("/api/contact",enquiry)).status,201);
  assert.equal((await send("/api/quote",enquiry)).status,201);
  assert.equal((await send("/api/newsletter",{email:"sender@example.com"})).status,201);
  assert.equal((await send("/api/contact",{name:"",email:"not-valid",message:""})).status,400);
  assert.equal((await send("/api/contact",{...enquiry,website_trap:"bot"})).status,400);
  assert.equal((await send("/api/contact",enquiry,{Origin:"https://other.example"})).status,403);
  assert.equal(sent.length,2);
  assert.equal(sent[0].to,"info.caglobalventures@gmail.com");
  assert.equal(sent[0].from,"enquiries@caglobalventures.com");
  assert.equal(sent[0].replyTo,"sender@example.com");
  assert.match(sent[0].text,/Example enquiry/);
  assert.match(sent[1].subject,/quote request/);
  // A delivery failure must never delete the enquiry or turn success into an error.
  env.ENQUIRY_EMAIL.send=async()=>{throw new Error("mock refusal");};
  const response=await send("/api/contact",{...enquiry,message:"Retained after mail error"});
  assert.equal(response.status,201);
  const {id}=await response.json();
  assert.ok(await env.DB.prepare("SELECT id FROM leads WHERE id = ?").bind(id).first());
  // Private lead access remains protected.
  const unauth=await worker.fetch(new Request(origin+"/api/leads"),env);
  assert.equal(unauth.status,401);
});
