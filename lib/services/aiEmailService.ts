export type EmailDraftRequest = { type:string; language:"Español"|"Inglés"; tone:string; contactName:string; companyName?:string; context?:string; userInstructions?:string };
export type EmailDraftResponse = { subject:string; body:string; shortVersion:string; suggestedNextStep:string; salesforceNote:string };

export async function generateEmailDraft(input: EmailDraftRequest): Promise<EmailDraftResponse> {
  const provider = process.env.AI_PROVIDER ?? "mock";
  if (provider !== "mock") {
    // future integration: OpenAI/Anthropic API with reduced prompt payload
  }
  const subject = input.language === "Español" ? `Seguimiento ${input.type} - ${input.companyName ?? "CSC"}` : `Follow-up ${input.type} - ${input.companyName ?? "CSC"}`;
  return {
    subject,
    body: `Hola ${input.contactName},\n\nGracias por tu tiempo. Te escribo para dar seguimiento (${input.type}) y proponer un siguiente paso concreto.\n\nUn saludo,`,
    shortVersion: `Hola ${input.contactName}, te escribo para hacer seguimiento y coordinar una llamada breve.`,
    suggestedNextStep: "Enviar manualmente y hacer follow-up en 5 días",
    salesforceNote: `Prepared tailored ${input.type} email for ${input.contactName} at ${input.companyName ?? "N/A"}.`
  };
}
