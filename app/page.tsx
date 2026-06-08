import { getRecords } from "@/app/actions/records"
import { RecordForm } from "@/components/record-form"
import { RecordsTable } from "@/components/records-table"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export const dynamic = "force-dynamic"

export default async function Page() {
  const records = await getRecords()

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-balance">
          Registro de Serviços
        </h1>
        <p className="mt-2 text-muted-foreground text-pretty">
          Cadastre os serviços executados e acompanhe o histórico de registros.
        </p>
      </header>

      <Card className="mb-10">
        <CardHeader>
          <CardTitle>Novo registro</CardTitle>
          <CardDescription>Preencha os campos abaixo para cadastrar um serviço.</CardDescription>
        </CardHeader>
        <CardContent>
          <RecordForm />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Registros cadastrados</CardTitle>
          <CardDescription>
            {records.length} {records.length === 1 ? "registro" : "registros"} no total.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <RecordsTable records={records} />
        </CardContent>
      </Card>
    </main>
  )
}
