import { pgTable, serial, text, boolean, timestamp } from "drizzle-orm/pg-core"

export const serviceRecords = pgTable("service_records", {
  id: serial("id").primaryKey(),
  nome: text("nome").notNull(),
  registro: text("registro").notNull(),
  setor: text("setor").notNull(),
  osnFerramenta: text("osn_ferramenta"),
  finalizado: boolean("finalizado").notNull().default(false),
  descricaoServico: text("descricao_servico"),
  dataInicio: timestamp("data_inicio"),
  dataFim: timestamp("data_fim"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
})

export type ServiceRecord = typeof serviceRecords.$inferSelect
