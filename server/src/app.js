import express from "express";
import cors from "cors";
import db from "./db.js";

const app=express();
const validStatuses=new Set(["planned","initiation","in_progress","on_hold","completed","cancelled"]);
const validCurrencies=new Set(["INR","USD","EUR","GBP"]);
const isValidDate=value=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(value))return false;const parsed=new Date(`${value}T00:00:00.000Z`);return !Number.isNaN(parsed.getTime())&&parsed.toISOString().slice(0,10)===value;};
app.use(cors({origin:process.env.CLIENT_ORIGIN||"http://127.0.0.1:5173"}));
app.use(express.json({limit:"32kb"}));
app.get("/api/health",(_req,res)=>res.json({status:"ok",service:"e-solutions-project-api"}));
app.get("/api/projects",(_req,res)=>res.json({items:db.prepare("SELECT * FROM projects ORDER BY updated_at DESC,id DESC").all()}));
app.post("/api/projects",(req,res)=>{
 const name=String(req.body.name||"").trim(),owner=String(req.body.owner||"").trim(),businessUnit=String(req.body.business_unit||"").trim(),category=String(req.body.category||"").trim(),currency=String(req.body.currency||"INR").toUpperCase(),budget=Number(req.body.budget_amount??0),startDate=req.body.start_date||null,targetDate=req.body.target_date||null;
 if(name.length<3||name.length>160)return res.status(400).json({error:"Project name must contain 3 to 160 characters."});
 if(!owner||owner.length>100)return res.status(400).json({error:"Enter a project owner (up to 100 characters)."});
 if(!businessUnit||businessUnit.length>100)return res.status(400).json({error:"Enter a business unit (up to 100 characters)."});
 if(!category||category.length>80)return res.status(400).json({error:"Enter a valid project category."});
 if(!validCurrencies.has(currency))return res.status(400).json({error:"Unsupported currency."});
 if(!Number.isFinite(budget)||budget<0||budget>1_000_000_000_000)return res.status(400).json({error:"Budget must be a valid non-negative amount."});
 if(startDate&&!isValidDate(startDate))return res.status(400).json({error:"Start date must be a real date in YYYY-MM-DD format."});
 if(targetDate&&!isValidDate(targetDate))return res.status(400).json({error:"Target date must be a real date in YYYY-MM-DD format."});
 if(startDate&&targetDate&&targetDate<startDate)return res.status(400).json({error:"Target date cannot be earlier than the start date."});
 const result=db.prepare("INSERT INTO projects (name,owner,business_unit,category,currency,budget_amount,start_date,target_date) VALUES (?,?,?,?,?,?,?,?)").run(name,owner,businessUnit,category,currency,budget,startDate,targetDate);
 return res.status(201).json(db.prepare("SELECT * FROM projects WHERE id=?").get(result.lastInsertRowid));
});
app.patch("/api/projects/:id",(req,res)=>{
 const id=Number(req.params.id),status=String(req.body.status||"");
 if(!Number.isSafeInteger(id)||id<1)return res.status(400).json({error:"Invalid project ID."});
 if(!validStatuses.has(status))return res.status(400).json({error:"Unsupported project status."});
 const result=db.prepare("UPDATE projects SET status=?,updated_at=CURRENT_TIMESTAMP WHERE id=?").run(status,id);
 if(!result.changes)return res.status(404).json({error:"Project not found."});
 return res.json(db.prepare("SELECT * FROM projects WHERE id=?").get(id));
});
app.delete("/api/projects/:id",(req,res)=>{
 const id=Number(req.params.id);
 if(!Number.isSafeInteger(id)||id<1)return res.status(400).json({error:"Invalid project ID."});
 const result=db.prepare("DELETE FROM projects WHERE id=?").run(id);
 if(!result.changes)return res.status(404).json({error:"Project not found."});
 return res.status(204).end();
});
export default app;
