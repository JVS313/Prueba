import { z } from "zod";
export const contactSchema = z.object({ firstName:z.string().min(1), lastName:z.string().min(1), status:z.string().min(1), source:z.string().min(1) });
