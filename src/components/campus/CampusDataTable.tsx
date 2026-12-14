import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { ArrowDown, ArrowUp, CaretLeft, CaretRight, Copy, Download, X } from '@phosphor-icons/react'
import type { CampusRow } from '../../lib/firebaseCampus'
import { buildCsv, paginateRows, sortCampusRows, type CampusRecord } from '../../lib/campusTableModel'

type Props = {
  moduleKey: string; rows: CampusRow[]; title: string; onAction?: (row: CampusRow) => void; actionLabel?: string
  showScopeColumn?: boolean; defaultView?: 'table' | 'cards'; toolbarExtra?: ReactNode
  statusPillClass: (s: string) => string; emptyState?: ReactNode
  renderRowActions?: (row: CampusRow) => ReactNode
}
type Column = { key: string; label: string; render?: (row: CampusRow) => ReactNode }
const labels: Record<string, string> = { courseCode: 'Code UE', code: 'Code', title: 'Titre', courseName: 'Intitulé', name: 'Nom', teachers: 'Enseignant(s)', teacher: 'Enseignant', program: 'Filière', programId: 'Filière', faculty: 'Faculté', facultyId: 'Faculté', academicYear: 'Édition', semester: 'Semestre', status: 'Statut', day: 'Jour', weekday: 'Jour', timeRange: 'Horaire', startsAt: 'Début', classroom: 'Salle', type: 'Type', capacity: 'Capacité', building: 'Bâtiment', kind: 'Catégorie', dueDate: 'Échéance', deadline: 'Échéance', score: 'Note', grade: 'Note', amount: 'Montant', date: 'Date', group: 'Groupe', level: 'Niveau', credits: 'Crédits', studentNumber: 'Matricule', email: 'E-mail', createdAt: 'Créé le', description: 'Description', attendance: 'Présence', fileUrl: 'Document' }
const configs: Record<string, string[]> = {
  courses: ['code', 'name', 'teachers', 'programId', 'academicYear', 'status'], schedule: ['day', 'timeRange', 'courseCode', 'type', 'classroom', 'teachers', 'programId', 'academicYear'],
  classrooms: ['code', 'name', 'kind', 'capacity', 'building', 'facultyId', 'status'], assignments: ['title', 'courseCode', 'dueDate', 'status'], grades: ['courseCode', 'title', 'score', 'grade', 'semester', 'status'],
  attendance: ['courseCode', 'date', 'attendance', 'status'], attendance_sessions: ['title', 'courseCode', 'date', 'startsAt', 'status'], enrollments: ['courseCode', 'program', 'level', 'semester', 'status'],
  library: ['title', 'courseCode', 'type', 'createdAt', 'fileUrl'], notifications: ['title', 'description', 'createdAt', 'status'], students: ['studentNumber', 'name', 'email', 'program', 'level', 'status'],
  tuition: ['title', 'amount', 'semester', 'date', 'status'], scholarships: ['title', 'amount', 'deadline', 'status'],
}
const internal = new Set(['uid', 'studentUid', 'universityId', 'programId', 'facultyId', 'photoUrl', 'source', 'updatedAt', 'term', 'isPublished', 'isOptional'])
function value(row: CampusRow, key: string) {
  const raw = row[key]
  if (raw == null || raw === '') return '—'
  if (typeof raw === 'boolean') return raw ? 'Oui' : 'Non'
  if (typeof raw === 'object') { const v = raw as { toDate?: () => Date }; if (v.toDate) return v.toDate().toLocaleString('fr-FR'); return JSON.stringify(raw) || '—' }
  return String(raw)
}
function human(key: string) { return labels[key] || key.replace(/([A-Z])/g, ' $1').replace(/[_-]/g, ' ').replace(/^./, (c) => c.toUpperCase()) }
function downloadCsv(rows: CampusRow[], columns: Column[], title: string) {
  const data = buildCsv(columns.map(({ key, label }) => ({ key, label })), rows as CampusRecord[])
  const url = URL.createObjectURL(new Blob([data], { type: 'text/csv;charset=utf-8' }))
  const anchor = document.createElement('a'); anchor.href = url; anchor.download = `${title.toLocaleLowerCase('fr').replace(/[^a-z0-9]+/g, '-') || 'campus'}.csv`; anchor.click(); URL.revokeObjectURL(url)
}

export default function CampusDataTable({ moduleKey, rows, title, onAction, actionLabel = 'Ouvrir', showScopeColumn = false, defaultView = 'table', toolbarExtra, statusPillClass, emptyState, renderRowActions }: Props) {
  const [view, setView] = useState(defaultView); const [density, setDensity] = useState<'comfort' | 'compact'>('comfort')
  const [sortKey, setSortKey] = useState(moduleKey === 'schedule' ? 'schedule' : 'default'); const [direction, setDirection] = useState<'asc' | 'desc'>('asc')
  const [page, setPage] = useState(1); const [pageSize, setPageSize] = useState(25); const [selected, setSelected] = useState<CampusRow | null>(null); const [copied, setCopied] = useState('')
  const keys = configs[moduleKey] || Object.keys(rows[0] || {}).filter((key) => key !== 'id' && !internal.has(key)).slice(0, 7)
  const columns = useMemo<Column[]>(() => {
    const result = keys.map((key) => ({ key, label: human(key), render: (row: CampusRow) => {
      const raw = row[key]
      const content = value(row, key)
      const program = [row.facultyId, row.programId, row.level].filter(Boolean).map(String)
      const semester = row.semester == null ? '' : /^s/i.test(String(row.semester)) ? String(row.semester).toUpperCase() : `S${row.semester}`
      const edition = [row.academicYear, semester].filter(Boolean).join(' · ')
      if (key === 'status') return <span className={`inline-flex min-h-7 items-center rounded-full px-2.5 text-xs font-semibold ${statusPillClass(content)}`}>{content}</span>
      if (key === 'programId') return <span className="font-medium">{program.length ? program.join(' · ').toLocaleUpperCase('fr') : '—'}</span>
      if (key === 'academicYear') return <span className="tabular-nums">{edition || '—'}</span>
      if (moduleKey === 'schedule' && key === 'courseCode') return <span className="min-w-0"><span className="block font-mono font-bold text-[#1E3A8A] dark:text-blue-300">{String(raw || row.code || '—')}</span><span className="block max-w-[16rem] truncate text-xs text-slate-500 dark:text-slate-400">{String(row.courseName || row.title || '')}</span>{row.isOptional && <span className="mt-1 inline-flex rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-800 dark:bg-amber-950 dark:text-amber-200">Opt.</span>}</span>
      if (key === 'code' || key === 'courseCode') return <span className="rounded-lg bg-blue-50 px-2.5 py-1 font-mono text-xs font-bold text-[#1E3A8A] dark:bg-blue-950/60 dark:text-blue-300">{String(raw || row.courseCode || row.code || '—')}</span>
      if (moduleKey === 'courses' && key === 'name') return <span className="inline-flex flex-wrap items-center gap-2">{String(raw || row.courseName || row.title || '—')}{row.isOptional && <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-800 dark:bg-amber-950 dark:text-amber-200">Optionnelle</span>}</span>
      if (key === 'type') {
        const type = content.toUpperCase()
        const color = type === 'CM' ? 'bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-200' : type === 'TD' ? 'bg-teal-100 text-teal-900 dark:bg-teal-950 dark:text-teal-200' : type === 'TP' ? 'bg-indigo-100 text-indigo-900 dark:bg-indigo-950 dark:text-indigo-200' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
        return <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${color}`}>{content}</span>
      }
      if (key === 'facultyId') return <span>{content.toLocaleUpperCase('fr')}</span>
      if (key === 'capacity' || key === 'amount' || key === 'score' || key === 'grade') return <span className="tabular-nums">{content}</span>
      if (key === 'capacity') return <span className="tabular-nums">{content}</span>
      return content
    } }))
    if (showScopeColumn && !result.some((column) => column.key === 'faculty')) result.push({ key: 'faculty', label: 'Faculté', render: (row) => value(row, 'faculty') !== '—' ? value(row, 'faculty') : value(row, 'facultyId') })
    if (onAction && moduleKey === 'assignments') result.push({ key: '__action', label: 'Action', render: (row) => <button type="button" className="min-h-11 rounded-lg bg-[#1E3A8A] px-3 text-xs font-semibold text-white hover:bg-[#172E6E]" onClick={(event) => { event.stopPropagation(); onAction(row) }}>{actionLabel}</button> })
    if (renderRowActions) result.push({ key: '__validation', label: 'Validation', render: (row) => <div onClick={(event) => event.stopPropagation()}>{renderRowActions(row)}</div> })
    return result
  }, [keys, moduleKey, onAction, actionLabel, showScopeColumn, statusPillClass, renderRowActions])
  const sorted = useMemo(() => sortCampusRows(rows as CampusRecord[], sortKey, direction) as CampusRow[], [rows, sortKey, direction])
  const pagination = paginateRows(sorted, page, pageSize)
  useEffect(() => setPage(1), [rows, sortKey, direction, pageSize])
  useEffect(() => {
    if (!selected) return
    const handle = (event: KeyboardEvent) => { if (event.key === 'Escape') setSelected(null) }
    window.addEventListener('keydown', handle); return () => window.removeEventListener('keydown', handle)
  }, [selected])
  const toggleSort = (key: string) => { if (sortKey === key) setDirection((d) => d === 'asc' ? 'desc' : 'asc'); else { setSortKey(key); setDirection('asc') } }
  const copy = async (label: string, valueToCopy: string) => { try { await navigator.clipboard.writeText(valueToCopy); setCopied(label); window.setTimeout(() => setCopied(''), 1500) } catch { setCopied('Copie indisponible') } }
  const sortable = columns.filter((column) => !column.key.startsWith('__'))
  return <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 dark:border-[#23314D] dark:bg-[#131C31] dark:text-slate-50">
    <div className="flex flex-col gap-3 border-b border-slate-200 p-4 dark:border-[#23314D] sm:flex-row sm:items-center sm:justify-between">
      <div><h2 className="text-base font-semibold">{title}</h2><p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{rows.length.toLocaleString('fr-FR')} entrée{rows.length > 1 ? 's' : ''}</p></div>
      <div className="flex flex-wrap items-center gap-2">{toolbarExtra}<div className="inline-flex rounded-lg bg-slate-100 p-1 dark:bg-slate-800"><button className={`min-h-11 rounded-md px-3 text-sm ${view === 'table' ? 'bg-white shadow-sm dark:bg-[#131C31]' : ''}`} onClick={() => setView('table')}>Tableau</button><button className={`min-h-11 rounded-md px-3 text-sm ${view === 'cards' ? 'bg-white shadow-sm dark:bg-[#131C31]' : ''}`} onClick={() => setView('cards')}>Cartes</button></div>
      <div className="inline-flex rounded-lg border border-slate-200 dark:border-[#23314D]"><button className="min-h-11 px-2.5 text-xs" onClick={() => setDensity('comfort')} aria-pressed={density === 'comfort'}>Confort</button><button className="min-h-11 px-2.5 text-xs" onClick={() => setDensity('compact')} aria-pressed={density === 'compact'}>Compact</button></div>
      <label className="flex min-h-11 items-center gap-2 rounded-lg border border-slate-200 px-2 dark:border-[#23314D]"><span className="sr-only">Trier par</span><select className="max-w-40 bg-transparent text-sm outline-none" value={sortKey} onChange={(e) => setSortKey(e.target.value)}><option value="default">Tri par défaut</option>{sortable.map((col) => <option key={col.key} value={col.key}>{col.label}</option>)}</select><button title={direction === 'asc' ? 'Croissant' : 'Décroissant'} aria-label="Inverser le sens du tri" className="grid min-h-11 min-w-11 place-items-center" onClick={() => setDirection((d) => d === 'asc' ? 'desc' : 'asc')}>{direction === 'asc' ? <ArrowUp aria-hidden="true" size={16}/> : <ArrowDown aria-hidden="true" size={16}/>}</button></label>
      <button className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#1E3A8A] px-3 text-sm font-semibold text-white hover:bg-[#172E6E]" onClick={() => downloadCsv(rows, sortable, title)}><Download aria-hidden="true" size={17}/>Exporter .csv</button></div>
    </div>
    {rows.length === 0 ? <div className="p-8 text-center text-sm text-slate-600 dark:text-slate-300">{emptyState || 'Aucune donnée à afficher.'}</div> : view === 'table' ? <div className="overflow-x-auto"><table className="w-full min-w-[760px] text-left text-sm"><thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-600 dark:bg-[#1E293B] dark:text-slate-300"><tr>{columns.map((col) => <th key={col.key} aria-sort={sortKey === col.key ? direction === 'asc' ? 'ascending' : 'descending' : 'none'} className="px-4 py-3">{col.key.startsWith('__') ? col.label : <button className="inline-flex min-h-11 items-center gap-1 font-semibold hover:text-[#1E3A8A] dark:hover:text-blue-400" onClick={() => toggleSort(col.key)}>{col.label}<span className={sortKey === col.key ? 'text-[#1E3A8A] dark:text-blue-400' : 'text-slate-400'}>{sortKey === col.key ? direction === 'asc' ? '↑' : '↓' : '↕'}</span></button>}</th>)}</tr></thead><tbody className="divide-y divide-slate-100 dark:divide-[#23314D]">{pagination.items.map((row) => <tr key={row.id} className="cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/60" onClick={() => setSelected(row)}>{columns.map((col) => <td key={col.key} className={`${density === 'compact' ? 'py-2' : 'py-3.5'} px-4`}>{col.render?.(row) ?? value(row, col.key)}</td>)}</tr>)}</tbody></table></div> : <div className={`grid gap-3 p-4 sm:grid-cols-2 xl:grid-cols-3 ${density === 'compact' ? 'gap-2' : ''}`}>{pagination.items.map((row) => <article key={row.id} className="rounded-xl border border-slate-200 p-4 dark:border-[#23314D]"><button className="min-h-11 w-full text-left hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-blue-700 dark:hover:bg-slate-800" onClick={() => setSelected(row)}><div className="space-y-3">{columns.filter(col=>!col.key.startsWith('__')).slice(0, 5).map((col) => <div key={col.key}><span className="block text-xs text-slate-600 dark:text-slate-300">{col.label}</span><span className="mt-1 block text-sm font-medium">{col.render?.(row) ?? value(row, col.key)}</span></div>)}</div></button>{renderRowActions&&<div className="mt-3 border-t border-slate-200 pt-3 dark:border-[#23314D]" onClick={event=>event.stopPropagation()}>{renderRowActions(row)}</div>}</article>)}</div>}
    {rows.length > 0 && <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 px-4 py-3 text-sm dark:border-[#23314D]"><span className="text-slate-600 dark:text-slate-300">Affichage <strong className="tabular-nums">{pagination.totalItems ? pagination.startIndex + 1 : 0}–{pagination.endIndex}</strong> sur <strong className="tabular-nums">{pagination.totalItems}</strong></span><div className="flex items-center gap-2"><label className="flex items-center gap-2">Lignes<select className="min-h-11 rounded-lg border border-slate-200 bg-transparent px-2 dark:border-[#23314D]" value={pageSize} onChange={(e) => setPageSize(Number(e.target.value))}><option>25</option><option>50</option><option>100</option></select></label><button aria-label="Page précédente" disabled={pagination.safePage <= 1} className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-slate-200 disabled:opacity-40 dark:border-[#23314D]" onClick={() => setPage((p) => Math.max(1, p - 1))}><CaretLeft aria-hidden="true" size={17}/></button>{Array.from({ length: Math.min(5, pagination.totalPages) }, (_, i) => Math.max(1, Math.min(pagination.totalPages - 4, pagination.safePage - 2)) + i).map((n) => <button key={n} aria-current={n === pagination.safePage ? 'page' : undefined} className={`min-h-11 min-w-11 rounded-lg ${n === pagination.safePage ? 'bg-[#1E3A8A] text-white' : 'border border-slate-200 dark:border-[#23314D]'}`} onClick={() => setPage(n)}>{n}</button>)}<button aria-label="Page suivante" disabled={pagination.safePage >= pagination.totalPages} className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-slate-200 disabled:opacity-40 dark:border-[#23314D]" onClick={() => setPage((p) => Math.min(pagination.totalPages, p + 1))}><CaretRight aria-hidden="true" size={17}/></button></div></div>}
    {selected && <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) setSelected(null) }}><section role="dialog" aria-modal="true" aria-labelledby="campus-detail-title" className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-[#23314D] dark:bg-[#131C31]"><div className="flex items-start justify-between gap-4"><div><p className="text-xs font-semibold uppercase tracking-wide text-teal-700 dark:text-teal-300">Détail campus</p><h2 id="campus-detail-title" className="mt-1 text-xl font-semibold">{value(selected, 'courseName') !== '—' ? value(selected, 'courseName') : value(selected, 'title') !== '—' ? value(selected, 'title') : title}</h2></div><button aria-label="Fermer" className="grid min-h-11 min-w-11 place-items-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800" onClick={() => setSelected(null)}><X aria-hidden="true" size={20}/></button></div><div className="mt-5 grid gap-3 sm:grid-cols-2">{Object.entries(selected).filter(([key, val]) => key !== 'id' && !internal.has(key) && val != null && val !== '').map(([key, val]) => <div key={key} className="rounded-xl bg-slate-50 p-3 dark:bg-[#1E293B]"><span className="block text-xs text-slate-600 dark:text-slate-300">{human(key)}</span><span className="mt-1 block break-words text-sm">{value(selected, key)}</span></div>)}</div><div className="mt-5 flex flex-wrap gap-2" onClick={event=>event.stopPropagation()}><button className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-200 px-3 text-sm dark:border-[#23314D]" onClick={() => void copy('Code UE', value(selected, 'courseCode') !== '—' ? value(selected, 'courseCode') : selected.id)}><Copy aria-hidden="true" size={16}/>{copied || (selected.courseCode ? 'Copier le code UE' : 'Copier l’identifiant')}</button>{renderRowActions?.(selected)}</div></section></div>}
  </section>
}
