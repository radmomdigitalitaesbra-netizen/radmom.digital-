import type { ServiceRecord } from "@/lib/db/schema"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

function formatDate(date: Date | null) {
  if (!date) return "—"
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date))
}

export function RecordsTable({ records }: { records: ServiceRecord[] }) {
  if (records.length === 0) {
    return (
      <p className="py-8 text-center text-sm text-muted-foreground">
        Nenhum registro cadastrado ainda.
      </p>
    )
  }

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nome</TableHead>
            <TableHead>Registro</TableHead>
            <TableHead>Setor</TableHead>
            <TableHead>OSN / Ferramenta</TableHead>
            <TableHead>Finalizado</TableHead>
            <TableHead>Descrição</TableHead>
            <TableHead>Início</TableHead>
            <TableHead>Finalização</TableHead>
            <TableHead>Cadastro</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {records.map((record) => (
            <TableRow key={record.id}>
              <TableCell className="font-medium">{record.nome}</TableCell>
              <TableCell>{record.registro}</TableCell>
              <TableCell>{record.setor}</TableCell>
              <TableCell>{record.osnFerramenta || "—"}</TableCell>
              <TableCell>
                <span
                  className={
                    record.finalizado
                      ? "inline-flex rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary"
                      : "inline-flex rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground"
                  }
                >
                  {record.finalizado ? "Sim" : "Não"}
                </span>
              </TableCell>
              <TableCell className="max-w-xs whitespace-normal text-muted-foreground">
                {record.descricaoServico || "—"}
              </TableCell>
              <TableCell className="whitespace-nowrap text-muted-foreground">
                {formatDate(record.dataInicio)}
              </TableCell>
              <TableCell className="whitespace-nowrap text-muted-foreground">
                {formatDate(record.dataFim)}
              </TableCell>
              <TableCell className="whitespace-nowrap text-muted-foreground">
                {formatDate(record.createdAt)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
