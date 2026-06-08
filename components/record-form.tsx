"use client"

import type React from "react"

import { useState, useTransition } from "react"
import { createRecord } from "@/app/actions/records"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { toast } from "sonner"
import { Plus, Trash2 } from "lucide-react"

const REGISTROS = [
  1, 2, 168, 362, 525, 721, 910, 957, 1131, 1279, 1390, 1452, 1524, 1542, 1653, 1718, 1825, 1833, 1909, 1984, 2138,
  2143, 2335, 2355, 2406, 2506, 2649, 2704, 2705, 2706, 2710, 2722, 2726, 2807, 2963, 2977,
]

type ServiceItem = {
  osnFerramenta: string
  finalizado: string
  descricaoServico: string
}

const emptyItem = (): ServiceItem => ({ osnFerramenta: "", finalizado: "", descricaoServico: "" })

const initialState = {
  nome: "",
  registro: "",
  setor: "",
  dataInicio: "",
  dataFim: "",
}

export function RecordForm() {
  const [isPending, startTransition] = useTransition()
  const [form, setForm] = useState(initialState)
  const [items, setItems] = useState<ServiceItem[]>([emptyItem()])

  function updateItem(index: number, field: keyof ServiceItem, value: string) {
    setItems((prev) => prev.map((item, i) => (i === index ? { ...item, [field]: value } : item)))
  }

  function addItem() {
    setItems((prev) => [...prev, emptyItem()])
  }

  function removeItem(index: number) {
    setItems((prev) => prev.filter((_, i) => i !== index))
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    if (!form.nome.trim()) return toast.error("Informe o nome.")
    if (!form.registro) return toast.error("Selecione o registro.")
    if (!form.setor) return toast.error("Selecione o setor.")
    if (!form.dataInicio) return toast.error("Informe a data e hora de início.")
    if (!form.dataFim) return toast.error("Informe a data e hora de finalização.")
    if (new Date(form.dataFim) < new Date(form.dataInicio)) {
      return toast.error("A data de finalização não pode ser anterior à de início.")
    }

    for (let i = 0; i < items.length; i++) {
      const item = items[i]
      if (!item.osnFerramenta.trim() || !item.finalizado || !item.descricaoServico.trim()) {
        return toast.error(`Preencha todos os campos do serviço ${i + 1}.`)
      }
    }

    startTransition(async () => {
      const result = await createRecord({ ...form, items })
      if (result?.error) {
        toast.error(result.error)
        return
      }
      const total = items.length
      toast.success(total > 1 ? `${total} registros salvos com sucesso!` : "Registro salvo com sucesso!")
      setForm(initialState)
      setItems([emptyItem()])
    })
  }

  const hasMore = items.length > 1

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="nome">
            Nome <span className="text-destructive">*</span>
          </Label>
          <Input
            id="nome"
            value={form.nome}
            onChange={(e) => setForm((f) => ({ ...f, nome: e.target.value }))}
            placeholder="Nome do colaborador"
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="registro">
            Registro <span className="text-destructive">*</span>
          </Label>
          <Select value={form.registro} onValueChange={(v) => setForm((f) => ({ ...f, registro: v }))}>
            <SelectTrigger id="registro">
              <SelectValue placeholder="Selecione o registro" />
            </SelectTrigger>
            <SelectContent>
              {REGISTROS.map((num) => (
                <SelectItem key={num} value={String(num)}>
                  {num}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="setor">
            Setor <span className="text-destructive">*</span>
          </Label>
          <Select value={form.setor} onValueChange={(v) => setForm((f) => ({ ...f, setor: v }))}>
            <SelectTrigger id="setor">
              <SelectValue placeholder="Selecione o setor" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Ferramentaria">Ferramentaria</SelectItem>
              <SelectItem value="Outros">Outros</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="hidden md:block" aria-hidden />

        <div className="flex flex-col gap-2">
          <Label htmlFor="dataInicio">
            Data e hora de início <span className="text-destructive">*</span>
          </Label>
          <Input
            id="dataInicio"
            type="datetime-local"
            value={form.dataInicio}
            onChange={(e) => setForm((f) => ({ ...f, dataInicio: e.target.value }))}
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="dataFim">
            Data e hora de finalização <span className="text-destructive">*</span>
          </Label>
          <Input
            id="dataFim"
            type="datetime-local"
            value={form.dataFim}
            onChange={(e) => setForm((f) => ({ ...f, dataFim: e.target.value }))}
          />
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {items.map((item, index) => (
          <div key={index} className="flex flex-col gap-4 rounded-lg border border-border bg-secondary/40 p-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-foreground">
                {index === 0 ? "Serviço" : `Serviço adicional ${index}`}
              </h3>
              {index > 0 && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => removeItem(index)}
                  className="h-8 gap-1 text-destructive hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                  Remover
                </Button>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor={`osn-${index}`}>
                OSN ou Ferramenta <span className="text-destructive">*</span>
              </Label>
              <Input
                id={`osn-${index}`}
                value={item.osnFerramenta}
                onChange={(e) => updateItem(index, "osnFerramenta", e.target.value)}
                placeholder="Nº da OSN ou ferramenta"
              />
            </div>

            <div className="flex flex-col gap-3">
              <Label>
                Finalizado <span className="text-destructive">*</span>
              </Label>
              <RadioGroup
                value={item.finalizado}
                onValueChange={(v) => updateItem(index, "finalizado", v)}
                className="flex gap-6"
              >
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="sim" id={`finalizado-sim-${index}`} />
                  <Label htmlFor={`finalizado-sim-${index}`} className="font-normal">
                    Sim
                  </Label>
                </div>
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="nao" id={`finalizado-nao-${index}`} />
                  <Label htmlFor={`finalizado-nao-${index}`} className="font-normal">
                    Não
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor={`descricao-${index}`}>
                Descrição do serviço executado <span className="text-destructive">*</span>
              </Label>
              <Textarea
                id={`descricao-${index}`}
                value={item.descricaoServico}
                onChange={(e) => updateItem(index, "descricaoServico", e.target.value)}
                placeholder="Descreva o serviço executado..."
                rows={4}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-3 rounded-lg border border-border p-4">
        <Label>Tem mais OSN ou Ferramenta?</Label>
        <RadioGroup
          value={hasMore ? "sim" : "nao"}
          onValueChange={(v) => {
            if (v === "sim") {
              addItem()
            } else {
              setItems((prev) => [prev[0]])
            }
          }}
          className="flex gap-6"
        >
          <div className="flex items-center gap-2">
            <RadioGroupItem value="sim" id="mais-sim" />
            <Label htmlFor="mais-sim" className="font-normal">
              Sim
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="nao" id="mais-nao" />
            <Label htmlFor="mais-nao" className="font-normal">
              Não
            </Label>
          </div>
        </RadioGroup>

        {hasMore && (
          <Button type="button" variant="outline" size="sm" onClick={addItem} className="mt-1 w-fit gap-1 bg-transparent">
            <Plus className="h-4 w-4" />
            Adicionar outra OSN/Ferramenta
          </Button>
        )}
      </div>

      <div className="flex justify-end">
        <Button type="submit" disabled={isPending}>
          {isPending ? "Salvando..." : "Salvar registro"}
        </Button>
      </div>
    </form>
  )
}
