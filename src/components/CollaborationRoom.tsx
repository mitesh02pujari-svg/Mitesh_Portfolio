import { useEffect, useRef, useState, type FormEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { EmailIcon, GitHubIcon, LinkedInIcon } from './SocialIcons';

gsap.registerPlugin(ScrollTrigger);

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function CollaborationRoom() {
  const sectionRef = useRef<HTMLElement>(null);
  const roomRef = useRef<HTMLDivElement>(null);
  const blueprintSvgRef = useRef<SVGSVGElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);
  const [preparedSummary, setPreparedSummary] = useState<string>('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (roomRef.current) {
        gsap.fromTo(
          roomRef.current,
          { y: 38, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: roomRef.current,
              start: 'top 84%',
              once: true,
            },
          }
        );
      }

      if (blueprintSvgRef.current) {
        const lines = blueprintSvgRef.current.querySelectorAll<SVGGeometryElement>(
          '.room-draw'
        );
        lines.forEach((el) => {
          const len = el.getTotalLength();
          gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
          gsap.to(el, {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: blueprintSvgRef.current,
              start: 'top 86%',
              end: 'bottom 45%',
              scrub: 0.65,
            },
          });
        });
      }

      if (headlineRef.current) {
        gsap.fromTo(
          headlineRef.current,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: headlineRef.current,
              start: 'top 86%',
              once: true,
            },
          }
        );
      }
    });

    return () => {
      mm.revert();
    };
  }, []);

  const validate = (values: FormState): FormErrors => {
    const next: FormErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!values.subject.trim() || values.subject.trim().length < 3) {
      next.subject = 'Please add a short subject line.';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      next.message = 'Please include a message of at least 10 characters.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const bodyText = [
      `From: ${form.name.trim()} (${form.email.trim()})`,
      '',
      form.message.trim(),
    ].join('\n');

    const mailtoHref = `mailto:${PERSONAL_INFO.social.email}?subject=${encodeURIComponent(
      form.subject.trim()
    )}&body=${encodeURIComponent(bodyText)}`;

    setPreparedMailto(mailtoHref);
    setPreparedSummary(
      `To: ${PERSONAL_INFO.social.email}\nSubject: ${form.subject.trim()}\n\n${bodyText}`
    );
    setCopied(false);

    const link = document.createElement('a');
    link.href = mailtoHref;
    link.click();
  };

  const handleCopyDraft = async () => {
    if (!preparedSummary) return;
    try {
      await navigator.clipboard.writeText(preparedSummary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-labelledby="contact-heading"
      className="relative bg-[#F8F8F6] border-t hairline-rule py-24 lg:py-32"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div
          ref={roomRef}
          className="bg-white border hairline-rule rounded-2xl overflow-hidden"
        >
          {/* Architectural Meeting Room Elevation Graphic Strip */}
          <div className="bg-[#0B0E11] text-[#F8F8F6] px-7 sm:px-12 pt-8 pb-6 border-b border-white/10 architectural-blueprint-dark">
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-[#F8F8F6]/65 mb-5">
              <span className="text-[#C8923A]">
                07 / Collaboration Room — Architectural Elevation
              </span>
              <span>Open for Internships &amp; Engineering Projects</span>
            </div>

            <svg
              ref={blueprintSvgRef}
              viewBox="0 0 1120 120"
              className="w-full h-auto max-h-[110px]"
              role="img"
              aria-label="Minimal architectural elevation drawing of a modern studio collaboration room"
            >
              <path
                className="room-draw"
                d="M 20 16 L 1100 16"
                fill="none"
                stroke="rgba(248,248,246,0.2)"
                strokeWidth="1"
              />
              <path
                className="room-draw"
                d="M 20 108 L 1100 108"
                fill="none"
                stroke="rgba(248,248,246,0.24)"
                strokeWidth="1.2"
              />
              <rect
                className="room-draw"
                x="64"
                y="16"
                width="210"
                height="92"
                fill="none"
                stroke="rgba(74,222,178,0.42)"
                strokeWidth="1.2"
              />
              <rect
                className="room-draw"
                x="846"
                y="16"
                width="210"
                height="92"
                fill="none"
                stroke="rgba(74,222,178,0.42)"
                strokeWidth="1.2"
              />
              <path
                className="room-draw"
                d="M 430 16 L 430 34 M 690 16 L 690 34 M 410 34 L 710 34"
                fill="none"
                stroke="#C8923A"
                strokeWidth="1.8"
              />
              <path
                className="room-draw"
                d="M 350 74 L 770 74 L 792 84 L 328 84 Z"
                fill="none"
                stroke="#F8F8F6"
                strokeWidth="1.6"
              />
              <path
                className="room-draw"
                d="M 390 84 L 390 108 M 730 84 L 730 108"
                fill="none"
                stroke="#F8F8F6"
                strokeWidth="1.6"
              />
              <circle cx="560" cy="74" r="3.5" fill="#C8923A" />
            </svg>
          </div>

          <div className="p-7 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
            {/* Left Column: Headline & Direct Channels */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="font-mono text-xs text-[#136F52] mb-3">
                  Direct Collaboration
                </p>
                <h2
                  id="contact-heading"
                  ref={headlineRef}
                  className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0D1114] leading-[1.06]"
                >
                  Have a Problem Worth Solving?
                </h2>
                <p className="mt-5 text-sm sm:text-base text-[#475159] leading-relaxed">
                  Let&apos;s connect about software engineering internships,
                  full-stack product builds, hackathons, or hardware-software
                  engineering collaborations.
                </p>
              </div>

              <div className="mt-10 pt-8 border-t hairline-rule space-y-3">
                <p className="font-mono text-xs text-[#475159] mb-2">
                  Verified Channels
                </p>

                <a
                  href={`mailto:${PERSONAL_INFO.social.email}`}
                  aria-label={`Email Mitesh Pujari at ${PERSONAL_INFO.social.email}`}
                  className="group flex items-center justify-between gap-4 p-3.5 rounded-lg bg-[#F8F8F6] border hairline-rule hover:border-[#136F52] hover:bg-white transition-colors"
                >
                  <span className="flex items-center gap-3.5 min-w-0">
                    <span className="h-9 w-9 rounded-md bg-white border hairline-rule flex items-center justify-center text-[#136F52] shrink-0">
                      <EmailIcon className="w-4 h-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[11px] text-[#475159]">
                        Email
                      </span>
                      <span className="block text-sm font-medium text-[#0D1114] truncate">
                        {PERSONAL_INFO.social.email}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 shrink-0 text-[#475159] group-hover:text-[#136F52]" />
                </a>

                <a
                  href={PERSONAL_INFO.social.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Mitesh Pujari's LinkedIn profile in a new tab"
                  className="group flex items-center justify-between gap-4 p-3.5 rounded-lg bg-[#F8F8F6] border hairline-rule hover:border-[#136F52] hover:bg-white transition-colors"
                >
                  <span className="flex items-center gap-3.5 min-w-0">
                    <span className="h-9 w-9 rounded-md bg-white border hairline-rule flex items-center justify-center text-[#136F52] shrink-0">
                      <LinkedInIcon className="w-4 h-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[11px] text-[#475159]">
                        LinkedIn
                      </span>
                      <span className="block text-sm font-medium text-[#0D1114] truncate">
                        Mitesh Pujari
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 shrink-0 text-[#475159] group-hover:text-[#136F52]" />
                </a>

                <a
                  href={PERSONAL_INFO.social.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Mitesh Pujari's GitHub profile in a new tab"
                  className="group flex items-center justify-between gap-4 p-3.5 rounded-lg bg-[#F8F8F6] border hairline-rule hover:border-[#136F52] hover:bg-white transition-colors"
                >
                  <span className="flex items-center gap-3.5 min-w-0">
                    <span className="h-9 w-9 rounded-md bg-white border hairline-rule flex items-center justify-center text-[#136F52] shrink-0">
                      <GitHubIcon className="w-4 h-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[11px] text-[#475159]">
                        GitHub
                      </span>
                      <span className="block text-sm font-medium text-[#0D1114] truncate">
                        @{PERSONAL_INFO.social.githubUsername}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 shrink-0 text-[#475159] group-hover:text-[#136F52]" />
                </a>
              </div>
            </div>

            {/* Right Column: Validated Contact Form */}
            <div className="lg:col-span-7 lg:border-l hairline-rule lg:pl-12">
              <h3 className="font-display text-xl font-semibold text-[#0D1114] mb-2">
                Prepare a direct message
              </h3>
              <p className="text-xs text-[#475159] mb-6 leading-relaxed">
                Submitting validates your fields and prepares an email draft to{' '}
                <span className="font-mono text-[#0D1114]">
                  {PERSONAL_INFO.social.email}
                </span>{' '}
                in your mail application.
              </p>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#0D1114] mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) {
                          setErrors((prev) => ({ ...prev, name: undefined }));
                        }
                      }}
                      placeholder="Your full name"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F8F6] border hairline-rule rounded-lg text-[#0D1114] placeholder:text-[#475159]/60 focus:bg-white focus:border-[#136F52] transition-colors"
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1.5 text-xs text-[#C8923A]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#0D1114] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) {
                          setErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8F8F6] border hairline-rule rounded-lg text-[#0D1114] placeholder:text-[#475159]/60 focus:bg-white focus:border-[#136F52] transition-colors"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1.5 text-xs text-[#C8923A]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-[#0D1114] mb-1.5"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    value={form.subject}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, subject: e.target.value }));
                      if (errors.subject) {
                        setErrors((prev) => ({ ...prev, subject: undefined }));
                      }
                    }}
                    placeholder="Internship opportunity or engineering collaboration"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F8F8F6] border hairline-rule rounded-lg text-[#0D1114] placeholder:text-[#475159]/60 focus:bg-white focus:border-[#136F52] transition-colors"
                  />
                  {errors.subject && (
                    <p role="alert" className="mt-1.5 text-xs text-[#C8923A]">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#0D1114] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message) {
                        setErrors((prev) => ({ ...prev, message: undefined }));
                      }
                    }}
                    placeholder="Share details about the problem, role, or engineering project..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F8F8F6] border hairline-rule rounded-lg text-[#0D1114] placeholder:text-[#475159]/60 focus:bg-white focus:border-[#136F52] transition-colors resize-y"
                  />
                  {errors.message && (
                    <p role="alert" className="mt-1.5 text-xs text-[#C8923A]">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#136F52] hover:bg-[#0E563F] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Open Email Draft</span>
                  </button>

                  {preparedMailto && (
                    <button
                      type="button"
                      onClick={() => {
                        setForm(INITIAL_FORM);
                        setPreparedMailto(null);
                        setPreparedSummary('');
                      }}
                      className="text-xs font-medium text-[#475159] hover:text-[#0D1114] underline underline-offset-4 cursor-pointer"
                    >
                      Clear form
                    </button>
                  )}
                </div>
              </form>

              {preparedMailto && (
                <div
                  role="status"
                  className="mt-6 p-5 rounded-xl bg-[#EFEFE9] border hairline-rule space-y-3"
                >
                  <p className="text-sm font-medium text-[#0D1114]">
                    Email draft prepared for {PERSONAL_INFO.social.email}
                  </p>
                  <p className="text-xs text-[#475159] leading-relaxed">
                    Your message is handed off directly to your email client
                    with no third-party form storage. If your mail app did not
                    open automatically, use the actions below.
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={preparedMailto}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#0B0E11] hover:bg-[#136F52] rounded-md transition-colors"
                    >
                      <span>Launch Mail Client</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#0D1114] bg-white border hairline-rule hover:bg-[#F8F8F6] rounded-md transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#136F52]" />
                          <span>Draft Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
