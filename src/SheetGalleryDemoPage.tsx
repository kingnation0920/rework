import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Award, Filter, Search, Sheet, Sparkles } from 'lucide-react';

type GalleryRow = {
  submitted_at: string;
  submitter_key: string;
  display_order: string;
  project_title: string;
  team_name: string;
  category: string;
  tools: string;
  description: string;
  project_url: string;
  thumbnail_url: string;
  is_featured: string;
  is_public: string;
};

type GalleryResponse = GalleryRow[] | { items?: GalleryRow[]; data?: GalleryRow[] };

const fallbackCsvUrl = '/google-sheets/public_gallery_sample.csv';
const configuredCsvUrl = import.meta.env.VITE_PUBLIC_GALLERY_CSV_URL as string | undefined;
const configuredJsonUrl = import.meta.env.VITE_PUBLIC_GALLERY_JSON_URL as string | undefined;

function parseCsvLine(line: string) {
  const cells: string[] = [];
  let cell = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const char = line[i];
    const next = line[i + 1];

    if (char === '"' && next === '"') {
      cell += '"';
      i += 1;
      continue;
    }

    if (char === '"') {
      inQuotes = !inQuotes;
      continue;
    }

    if (char === ',' && !inQuotes) {
      cells.push(cell.trim());
      cell = '';
      continue;
    }

    cell += char;
  }

  cells.push(cell.trim());
  return cells;
}

function parseCsv(csv: string): GalleryRow[] {
  const lines = csv
    .replace(/^\uFEFF/, '')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  const [headerLine, ...rows] = lines;
  if (!headerLine) return [];

  const headers = parseCsvLine(headerLine);
  return rows.map((row) => {
    const values = parseCsvLine(row);
    return headers.reduce((record, header, index) => {
      record[header as keyof GalleryRow] = values[index] ?? '';
      return record;
    }, {} as GalleryRow);
  });
}

function normalizeRows(response: GalleryResponse): GalleryRow[] {
  if (Array.isArray(response)) return response;
  return response.items ?? response.data ?? [];
}

function isTrue(value: string) {
  return ['true', '1', 'yes', 'y', '공개', '예', '동의', '동의함'].includes(value.trim().toLowerCase());
}

function submittedTime(row: GalleryRow) {
  const timestamp = Date.parse(row.submitted_at);
  return Number.isNaN(timestamp) ? 0 : timestamp;
}

function latestBySubmitter(rows: GalleryRow[]) {
  const latest = new Map<string, GalleryRow>();

  rows.forEach((row) => {
    const key = (row.submitter_key || `${row.team_name}:${row.project_title}`).trim();
    const current = latest.get(key);

    if (!current || submittedTime(row) >= submittedTime(current)) {
      latest.set(key, row);
    }
  });

  return Array.from(latest.values());
}

function toolTags(tools: string) {
  return tools
    .split(/[;,]/)
    .map((tool) => tool.trim())
    .filter(Boolean);
}

function normalizeUrl(url: string) {
  const trimmed = url.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('/')) return trimmed;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

function queryParam(name: string) {
  if (typeof window === 'undefined') return '';
  return new URLSearchParams(window.location.search).get(name)?.trim() ?? '';
}

export default function SheetGalleryDemoPage() {
  const [rows, setRows] = useState<GalleryRow[]>([]);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  const jsonUrl = queryParam('json') || configuredJsonUrl || '';
  const csvUrl = queryParam('csv') || configuredCsvUrl || fallbackCsvUrl;
  const sourceUrl = jsonUrl || csvUrl;
  const sourceType = jsonUrl ? 'json' : 'csv';

  useEffect(() => {
    let cancelled = false;

    async function loadRows() {
      try {
        setStatus('loading');
        const response = await fetch(sourceUrl);
        if (!response.ok) throw new Error(`Gallery load failed: ${response.status}`);

        if (sourceType === 'json') {
          const json = (await response.json()) as GalleryResponse;
          if (!cancelled) setRows(normalizeRows(json));
        } else {
          const csv = await response.text();
          if (!cancelled) setRows(parseCsv(csv));
        }

        if (!cancelled) setStatus('ready');
      } catch {
        if (!cancelled) setStatus('error');
      }
    }

    loadRows();
    return () => {
      cancelled = true;
    };
  }, [sourceType, sourceUrl]);

  const publicRows = useMemo(() => {
    return latestBySubmitter(rows.filter((row) => isTrue(row.is_public)))
      .sort((a, b) => Number(a.display_order || 999) - Number(b.display_order || 999));
  }, [rows]);

  const categories = useMemo(() => {
    return Array.from(new Set(publicRows.map((row) => row.category).filter(Boolean)));
  }, [publicRows]);

  const filteredRows = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return publicRows.filter((row) => {
      const matchesCategory = category === 'all' || row.category === category;
      const searchable = [row.project_title, row.team_name, row.category, row.tools, row.description].join(' ').toLowerCase();
      return matchesCategory && (!normalizedQuery || searchable.includes(normalizedQuery));
    });
  }, [category, publicRows, query]);

  return (
    <main className="min-h-screen bg-[#f5f7fb] text-slate-950">
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-10">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="inline-flex items-center gap-2 text-sm font-bold text-blue-700">
                <Sheet size={16} />
                Google Form Auto Gallery
              </p>
              <h1 className="mt-3 text-4xl font-extrabold tracking-normal text-slate-950">AI/AX 수강생 결과물 갤러리</h1>
              <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
                구글폼 제출 결과 중 공개 가능한 결과물만 자동으로 불러옵니다. 같은 Google ID가 여러 번 제출하면 가장 최신 결과만 보여줍니다.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center sm:min-w-96">
              <div className="border border-slate-200 bg-slate-50 p-3">
                <p className="text-2xl font-bold text-slate-950">{publicRows.length}</p>
                <p className="mt-1 text-xs font-semibold text-slate-500">공개 결과물</p>
              </div>
              <div className="border border-slate-200 bg-slate-50 p-3">
                <p className="text-2xl font-bold text-slate-950">{publicRows.filter((row) => isTrue(row.is_featured)).length}</p>
                <p className="mt-1 text-xs font-semibold text-slate-500">우수작</p>
              </div>
              <div className="border border-slate-200 bg-slate-50 p-3">
                <p className="text-2xl font-bold text-slate-950">{categories.length}</p>
                <p className="mt-1 text-xs font-semibold text-slate-500">카테고리</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-6">
        <div className="mb-5 grid gap-3 border border-slate-200 bg-white p-4 lg:grid-cols-[1fr_240px]">
          <label className="relative block">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="프로젝트, 팀명, 도구, 설명 검색"
              className="h-11 w-full border border-slate-300 bg-white pl-10 pr-3 text-sm outline-none focus:border-blue-500"
            />
          </label>
          <label className="relative block">
            <Filter className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="h-11 w-full border border-slate-300 bg-white pl-10 pr-3 text-sm outline-none focus:border-blue-500"
            >
              <option value="all">전체 카테고리</option>
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
        </div>

        {status === 'error' && (
          <div className="border border-amber-200 bg-amber-50 p-4 text-sm font-semibold text-amber-900">
            갤러리 데이터를 불러오지 못했습니다. Apps Script JSON 주소 또는 CSV 게시 주소를 확인해주세요.
          </div>
        )}

        {status === 'loading' && <div className="border border-slate-200 bg-white p-6 text-sm text-slate-500">갤러리를 불러오는 중입니다.</div>}

        {status === 'ready' && filteredRows.length === 0 && (
          <div className="border border-slate-200 bg-white p-6 text-sm text-slate-500">아직 공개된 결과물이 없습니다.</div>
        )}

        {status === 'ready' && filteredRows.length > 0 && (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filteredRows.map((row) => {
              const projectUrl = normalizeUrl(row.project_url);

              return (
                <article key={`${row.submitter_key}-${row.submitted_at}-${row.project_title}`} className="overflow-hidden border border-slate-200 bg-white">
                  <div className="relative aspect-[16/10] bg-slate-200">
                    {row.thumbnail_url ? (
                      <img src={row.thumbnail_url} alt="" className="h-full w-full object-cover" />
                    ) : (
                      <div className="flex h-full items-center justify-center text-slate-400">
                        <Sparkles size={32} />
                      </div>
                    )}
                    {isTrue(row.is_featured) && (
                      <span className="absolute left-3 top-3 inline-flex items-center gap-1 bg-blue-700 px-2.5 py-1 text-xs font-bold text-white">
                        <Award size={14} />
                        우수작
                      </span>
                    )}
                  </div>
                  <div className="p-4">
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <span className="border border-blue-100 bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-700">{row.category}</span>
                      <span className="text-xs font-semibold text-slate-500">{row.team_name}</span>
                    </div>
                    <h2 className="text-xl font-bold leading-snug text-slate-950">{row.project_title}</h2>
                    <p className="mt-3 line-clamp-3 min-h-16 text-sm leading-6 text-slate-600">{row.description}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {toolTags(row.tools).map((tool) => (
                        <span key={tool} className="bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-600">
                          {tool}
                        </span>
                      ))}
                    </div>
                    {projectUrl ? (
                      <a
                        href={projectUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-5 inline-flex h-10 w-full items-center justify-center gap-2 bg-slate-950 px-3 text-sm font-bold text-white"
                      >
                        결과물 열기
                        <ArrowUpRight size={16} />
                      </a>
                    ) : (
                      <div className="mt-5 inline-flex h-10 w-full items-center justify-center bg-slate-100 px-3 text-sm font-bold text-slate-500">
                        결과물 링크 준비중
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
