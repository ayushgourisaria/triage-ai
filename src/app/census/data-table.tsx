
"use client";

import React from 'react';
import Link from 'next/link';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { patients, Patient } from '@/lib/data';
import { cn, formatMinutes } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { ArrowUpDown, PlusCircle, MinusCircle, Heart, Thermometer, Wind, Droplets, Activity, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { Card, CardContent } from '@/components/ui/card';

type SortKey = keyof Patient;

const columns: {
  key: SortKey;
  header: string;
  render: (patient: Patient) => React.ReactNode;
}[] = [
  {
    key: 'recommended_priority_rank',
    header: 'Rank',
    render: (p) => <span className="font-mono">{p.recommended_priority_rank}</span>,
  },
  {
    key: 'patient_id',
    header: 'Patient',
    render: (p) => (
      <Link href={`/patient/${p.patient_id}`} className="font-medium text-primary hover:underline">
        {p.patient_id}
      </Link>
    ),
  },
  {
    key: 'risk_level',
    header: 'Risk',
    render: (p) => (
      <Badge
        variant={p.risk_level === 'High' ? 'destructive' : p.risk_level === 'Medium' ? 'secondary' : 'default'}
        className={cn(
          p.risk_level === 'High' && 'bg-red-500/20 text-red-400 border-red-500/30',
          p.risk_level === 'Medium' && 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
          p.risk_level === 'Low' && 'bg-green-500/20 text-green-400 border-green-500/30'
        )}
      >
        {p.risk_level}
      </Badge>
    ),
  },
  {
    key: 'esi',
    header: 'ESI',
    render: (p) => p.esi,
  },
  {
    key: 'time_in_ed_minutes',
    header: 'Time in ED',
    render: (p) => formatMinutes(p.time_in_ed_minutes),
  },
  {
    key: 'current_status',
    header: 'Status',
    render: (p) => (
      <span
        className={cn(
          'capitalize',
          p.current_status === 'waiting'
            ? 'text-yellow-400'
            : 'text-blue-400'
        )}
      >
        {p.current_status.replace('_', ' ')}
      </span>
    ),
  },
  {
    key: 'bed_no',
    header: 'Bed',
    render: (p) => p.bed_no || <span className="text-muted-foreground">N/A</span>,
  },
];

const ExpandedRowContent = ({ patient }: { patient: Patient }) => (
    <Card className="bg-muted/50 rounded-none border-x-0 border-b-0 border-t">
        <CardContent className="p-4 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <div>
                    <h4 className="font-semibold text-sm mb-2">Demographics</h4>
                     <div className="flex items-center gap-2 text-sm"><User className="w-4 h-4 text-muted-foreground" /> Age: <strong>{patient.age}</strong></div>
                </div>
                <div>
                    <h4 className="font-semibold text-sm mb-2">Vitals at triage</h4>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
                        <div className="flex items-center gap-2"><Heart className="w-3 h-3 text-red-500" /> HR: <strong>{patient.triage_vital_hr}</strong></div>
                        <div className="flex items-center gap-2"><Droplets className="w-3 h-3 text-blue-500" /> SBP: <strong>{patient.triage_vital_sbp}</strong></div>
                        <div className="flex items-center gap-2"><Wind className="w-3 h-3 text-green-500" /> RR: <strong>{patient.triage_vital_rr}</strong></div>
                        <div className="flex items-center gap-2"><Activity className="w-3 h-3 text-purple-500" /> O₂: <strong>{patient.triage_vital_o2}%</strong></div>
                        <div className="flex items-center gap-2 col-span-2"><Thermometer className="w-3 h-3 text-orange-500" /> Temp: <strong>{patient.triage_vital_temp}°F</strong></div>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">Recorded at arrival</p>
                </div>
                <div>
                    <h4 className="font-semibold text-sm mb-2">Risk Summary</h4>
                    <div className="text-xs space-y-2">
                        <div>
                            Risk Level: <Badge
                                variant={patient.risk_level === 'High' ? 'destructive' : patient.risk_level === 'Medium' ? 'secondary' : 'default'}
                                className={cn('text-xs', 
                                    patient.risk_level === 'High' ? 'bg-red-500/10 text-red-400' : 
                                    patient.risk_level === 'Medium' ? 'bg-yellow-500/10 text-yellow-400' :
                                    'bg-green-500/10 text-green-400'
                                )}
                            >{patient.risk_level}</Badge>
                        </div>
                        <div>Suggested flow priority: <strong className="font-mono">{patient.recommended_priority_rank}</strong></div>
                    </div>
                </div>
                <div className="md:col-span-3">
                     <h4 className="font-semibold text-sm mb-2">Likely Drivers</h4>
                     <p className="text-xs italic text-muted-foreground">
                        {patient.likely_drivers}
                     </p>
                </div>
            </div>
            <div className="flex justify-end mt-4">
                 <Button asChild size="sm">
                    <Link href={`/patient/${patient.patient_id}`}>View full patient details</Link>
                </Button>
            </div>
        </CardContent>
    </Card>
);

export function DataTable() {
  const [sortConfig, setSortConfig] = React.useState<{
    key: SortKey;
    direction: 'asc' | 'desc';
  } | null>({ key: 'recommended_priority_rank', direction: 'asc' });

  const [filter, setFilter] = React.useState('');
  const [openRow, setOpenRow] = React.useState<string | null>(null);

  const handleSort = (key: SortKey) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (
      sortConfig &&
      sortConfig.key === key &&
      sortConfig.direction === 'asc'
    ) {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const sortedPatients = React.useMemo(() => {
    let sortableItems = [...patients];
    if (sortConfig !== null) {
      sortableItems.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableItems;
  }, [sortConfig]);
  
  const filteredPatients = sortedPatients.filter(p =>
    Object.values(p).some(val => 
        String(val).toLowerCase().includes(filter.toLowerCase())
    )
  );

  return (
    <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
      <div className="p-4">
        <Input
          placeholder="Filter patients..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="max-w-sm"
        />
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-12" />
            {columns.map((col) => (
              <TableHead key={col.key}>
                <Button variant="ghost" onClick={() => handleSort(col.key)}>
                  {col.header}
                  <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredPatients.map((patient) => {
            const isOpen = openRow === patient.patient_id;
            return (
                <React.Fragment key={patient.patient_id}>
                  <TableRow
                    className={cn(
                      'cursor-pointer',
                      isOpen && 'bg-muted/50',
                      patient.risk_level === 'High' && 'bg-destructive/10 hover:bg-destructive/20'
                    )}
                    onClick={() => setOpenRow(isOpen ? null : patient.patient_id)}
                  >
                    <TableCell>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                            {isOpen ? <MinusCircle className="h-4 w-4"/> : <PlusCircle className="h-4 w-4" />}
                        </Button>
                    </TableCell>
                    {columns.map((col) => (
                      <TableCell key={col.key}>{col.render(patient)}</TableCell>
                    ))}
                  </TableRow>
                  {isOpen && (
                    <tr>
                      <td colSpan={columns.length + 1} className="p-0 bg-muted/30">
                          <ExpandedRowContent patient={patient} />
                      </td>
                    </tr>
                  )}
                </React.Fragment>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
