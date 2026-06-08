"use server"

import { db } from "@/lib/db"
import { serviceRecords } from "@/lib/db/schema"
import { desc } from "drizzle-orm"
import { revalidatePath } from "next/cache"

export async function getRecords() {
  return db.select().from(serviceRecords).orderBy(desc(serviceRecords.createdAt))
}

type ServiceItem = {
  osnFerramenta: string
  finalizado: string
  descricaoServico: string
}

type RecordInput = {
  nome: string
  registro: string
  setor: string
  dataInicio: string
  dataFim: string
  items: ServiceItem[]
}

export async function createRecord(input: RecordInput) {
  const nome = input.nome?.trim()
  const registro = input.registro?.trim()
  const setor = input.setor?.trim()
  const dataInicioRaw = input.dataInicio?.trim()
  const dataFimRaw = input.dataFim?.trim()
  const items = Array.isArray(input.items) ? input.items : []

  if (!nome || !registro || !setor || !dataInicioRaw || !dataFimRaw || items.length === 0) {
    return { error: "Todos os campos são obrigatórios." }
  }

  const cleaned = items.map((item) => ({
    osnFerramenta: item.osnFerramenta?.trim() ?? "",
    finalizado: item.finalizado?.trim() ?? "",
    descricaoServico: item.descricaoServico?.trim() ?? "",
  }))

  if (cleaned.some((item) => !item.osnFerramenta || !item.finalizado || !item.descricaoServico)) {
    return { error: "Preencha OSN/Ferramenta, Finalizado e Descrição em todos os serviços." }
  }

  await db.insert(serviceRecords).values(
    cleaned.map((item) => ({
      nome,
      registro,
      setor,
      osnFerramenta: item.osnFerramenta,
      finalizado: item.finalizado === "sim",
      descricaoServico: item.descricaoServico,
      dataInicio: new Date(dataInicioRaw),
      dataFim: new Date(dataFimRaw),
    })),
  )

  revalidatePath("/")
  return { success: true }
}
