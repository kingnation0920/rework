import { ArrowRight, CheckCircle2, ClipboardList, ExternalLink, FileSpreadsheet, Sparkles } from 'lucide-react';

const formUrl =
  (import.meta.env.VITE_GEMS_SUBMISSION_FORM_URL as string | undefined) ||
  'https://forms.gle/x8ymjCeeskhssNcR9';

const formFields = ['이름', '이메일', '팀명', '프로젝트 제목', '결과물 링크', '결과물 설명', '사용 도구', '공개 동의'];

export default function GemsAssignmentPage() {
  return (
    <main className="min-h-screen bg-[#f5f7fb] text-slate-950">
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-5 py-10">
          <p className="inline-flex items-center gap-2 text-sm font-bold text-blue-700">
            <Sparkles size={16} />
            AI/AX 교육과정 1차 과제
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-normal">GEMS 만들기</h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">
            오늘 만든 GEMS 결과물을 링크로 제출해주세요. 제출된 결과물은 운영진 검토 후 공개 동의가 있는 결과물만 갤러리에 노출됩니다.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {formUrl ? (
              <a
                href={formUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center gap-2 bg-blue-700 px-4 text-sm font-bold text-white"
              >
                과제 제출하기
                <ExternalLink size={16} />
              </a>
            ) : (
              <span className="inline-flex h-11 items-center gap-2 border border-amber-200 bg-amber-50 px-4 text-sm font-bold text-amber-900">
                Google Form URL 연결 필요
              </span>
            )}
            <a href="/gallery-demo" className="inline-flex h-11 items-center gap-2 border border-slate-300 bg-white px-4 text-sm font-bold text-slate-800">
              제출 갤러리 보기
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-5 px-5 py-6 lg:grid-cols-[1fr_360px]">
        <article className="border border-slate-200 bg-white p-5">
          <h2 className="flex items-center gap-2 text-xl font-bold">
            <ClipboardList size={20} className="text-blue-700" />
            제출 전에 확인할 것
          </h2>
          <div className="mt-5 grid gap-3">
            {[
              'GEMS 결과물 링크가 열리는지 확인해주세요.',
              '팀으로 만든 경우 팀명을 통일해서 적어주세요.',
              '설명에는 어떤 문제를 해결하는 GEMS인지 적어주세요.',
              '공개 동의가 있어도 운영진 검토 전에는 공개되지 않습니다.',
            ].map((item) => (
              <div key={item} className="flex gap-3 border border-slate-200 p-3">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-blue-700" />
                <p className="text-sm leading-6 text-slate-700">{item}</p>
              </div>
            ))}
          </div>
        </article>

        <aside className="border border-slate-200 bg-white p-5">
          <h2 className="flex items-center gap-2 text-xl font-bold">
            <FileSpreadsheet size={20} className="text-blue-700" />
            제출 항목
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {formFields.map((field) => (
              <span key={field} className="border border-blue-100 bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-700">
                {field}
              </span>
            ))}
          </div>
          <p className="mt-5 text-sm leading-6 text-slate-600">
            운영자는 Google Sheet의 `submissions` 탭에서 검토하고, 공개할 결과물만 `public_gallery` 탭으로 옮기면 됩니다.
          </p>
        </aside>
      </section>
    </main>
  );
}
