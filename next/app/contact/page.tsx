import type { Metadata } from 'next';
import { SITE } from '@/lib/data';
import { ContactForm } from '@/components/ContactForm';

export const metadata: Metadata = {
  title: '문의하기 - 영업일 1일 내 답변',
  description: '기업 AI 교육·AX 구축·운영 문의. 영업일 1일 내 답변드립니다.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <main>
      <section className="section cta" style={{ paddingTop: '9rem' }}>
        <div className="inner">
          <div className="cta-card">
            <div className="contact-grid">
              <div className="reveal contact-copy">
                <p className="overline">Contact</p>
                <h2>어디서부터 시작할지,<br /><strong>문의로 남겨 주세요</strong></h2>
                <p className="lead">교육이 먼저인지, 구축이 먼저인지. 남겨 주신 내용을 보고 귀사에 맞는 순서를 회신드립니다.</p>
                <p className="sla">
                  영업일 1일 내 답변드립니다.{' · '}
                  <a href={`mailto:${SITE.email}`} style={{ textDecoration: 'underline', textUnderlineOffset: 3 }}>{SITE.email}</a>
                </p>
              </div>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
