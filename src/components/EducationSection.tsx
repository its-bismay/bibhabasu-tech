import { EDUCATION } from '../data/portfolio';
import { HighlightText } from './HighlightText';

export function EducationSection() {
  return (
    <section
      id="education"
      className="swiss-paper-grid mx-auto max-w-[1280px] border-t border-[#D8D8D2] px-6 py-20 md:px-10 md:py-24"
    >
      <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
        <div className="space-y-2 md:col-span-4">
          <div className="font-mono-nums text-xs font-medium text-[#71717A]">04. Education</div>
          <h2 className="text-4xl font-bold tracking-[-0.04em] text-[#0F0F0F] md:text-5xl">
            Academics
          </h2>
        </div>

        <div className="space-y-10 border-t-[1.5px] border-[#0F0F0F] pt-6 md:col-span-8 md:border-t-0 md:pt-0">
          {EDUCATION.map((edu) => (
            <div key={edu.institution} className="space-y-6">
              <div className="flex flex-col justify-between gap-4 border-b border-[#D8D8D2] pb-6 sm:flex-row sm:items-end">
                <div className="space-y-1">
                  <h3 className="text-2xl font-bold tracking-[-0.03em] text-[#0F0F0F]">
                    {edu.degree}
                  </h3>
                  <p className="text-sm text-[#4A4A4F]">
                    {edu.institution} · {edu.location}
                  </p>
                </div>
                <div className="flex items-center gap-4 shrink-0 sm:flex-col sm:items-end sm:gap-1">
                  {edu.score && (
                    <HighlightText tone="amber" className="text-sm">
                      {edu.score}
                    </HighlightText>
                  )}
                  <span className="font-mono-nums text-xs text-[#71717A]">{edu.period}</span>
                </div>
              </div>

              <div className={`grid grid-cols-1 gap-6 ${edu.honors || edu.leadership ? 'sm:grid-cols-2' : ''}`}>
                <div className="space-y-1.5">
                  <h4 className="text-xs font-semibold text-[#0F0F0F]">Relevant Subjects Covered</h4>
                  <p className="text-sm leading-relaxed text-[#4A4A4F]">
                    {edu.coursework.map((subject, idx) => (
                      <span key={subject}>
                        {idx > 0 && ' · '}
                        {subject === 'Data Structures & Algorithms' ? (
                          <HighlightText tone="cobalt">{subject}</HighlightText>
                        ) : (
                          subject
                        )}
                      </span>
                    ))}
                  </p>
                </div>
                {(edu.honors || edu.leadership) && (
                  <div className="space-y-1.5">
                    <h4 className="text-xs font-semibold text-[#0F0F0F]">Honors & Leadership</h4>
                    <p className="text-sm leading-relaxed text-[#4A4A4F]">
                      {edu.honors && (
                        <span className="font-semibold text-[#0F0F0F]">{edu.honors}. </span>
                      )}
                      {edu.leadership}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
