import "server-only";
import { db } from "@/db";
import { leads, type NewLead } from "@/db/schema";

/** The only place that writes leads. Throws on any database error. */
export async function saveLead(lead: NewLead): Promise<{ id: string }> {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not set");
  const [row] = await db.insert(leads).values(lead).returning({ id: leads.id });
  if (!row) throw new Error("Insert returned no row");
  return row;
}
