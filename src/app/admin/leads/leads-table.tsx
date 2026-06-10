"use client";

import { useMemo, useState } from "react";
import { Search, Plus } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import { Card } from "@/components/ui/card";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { demoProspects, prospectStatusLabels } from "@/lib/demo-data";
import type { ProspectStatus } from "@/lib/supabase/types";

const statuses = Object.keys(prospectStatusLabels) as ProspectStatus[];

export function LeadsTable() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<"all" | ProspectStatus>("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return demoProspects.filter((p) => {
      const matchesQuery =
        !q ||
        [p.name, p.company, p.position, p.email, p.source]
          .filter(Boolean)
          .some((v) => v!.toLowerCase().includes(q));
      const matchesStatus = status === "all" || p.status === status;
      return matchesQuery && matchesStatus;
    });
  }, [query, status]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search name, company, email…"
            className="pl-9"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <Select
          className="sm:w-52"
          value={status}
          onChange={(e) => setStatus(e.target.value as typeof status)}
          aria-label="Filter by status"
        >
          <option value="all">All statuses</option>
          {statuses.map((s) => (
            <option key={s} value={s}>
              {prospectStatusLabels[s]}
            </option>
          ))}
        </Select>
        <Button variant="brand">
          <Plus className="size-4" />
          Add lead
        </Button>
      </div>

      <Card className="overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Company</TableHead>
              <TableHead>Position</TableHead>
              <TableHead>Source</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Tags</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((p) => (
              <TableRow key={p.id}>
                <TableCell>
                  <div className="font-medium">{p.name}</div>
                  <div className="text-xs text-muted-foreground">{p.email}</div>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {p.company}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {p.position}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {p.source}
                </TableCell>
                <TableCell>
                  <StatusBadge status={p.status} />
                </TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {p.tags?.map((t) => (
                      <Badge key={t} variant="outline" className="text-[10px]">
                        {t}
                      </Badge>
                    ))}
                  </div>
                </TableCell>
              </TableRow>
            ))}
            {filtered.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="py-10 text-center text-muted-foreground"
                >
                  No prospects match your filters.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
