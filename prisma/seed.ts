import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
async function main(){
  const user = await prisma.user.upsert({ where:{email:"demo@crm.local"}, update:{}, create:{email:"demo@crm.local", passwordHash:"mock-hash"}});
  const companies = await Promise.all(["Iberia Legal Partners","Atlas PE","Nova Data Centers","Horizon Real Estate","Mediterranean Fund Services"].map((name,i)=>prisma.company.create({data:{userId:user.id,name,type:"Otro",relationStatus:"Abierta",potential:["Alto","Estratégico","Medio","Alto","Medio"][i]}})));
  for (let i=1;i<=10;i++) await prisma.contact.create({data:{userId:user.id,firstName:`Contacto${i}`,lastName:"Demo",contactType:"General Counsel",relationLevel:"Warm",status:"Nuevo",source:"Evento",companyId:companies[i%5].id}});
}
main().finally(()=>prisma.$disconnect());
