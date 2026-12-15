import { ArrowUp } from 'lucide-react';
import { BRAND_ASSETS, CHAPTERS, PERSONAL_INFO } from '../data/portfolioData';
import { EmailIcon, GitHubIcon, LinkedInIcon } from './SocialIcons';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#0B0E11] text-[#F8F8F6] border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/12 items-start">
          {/* Final MP Logo Brand Signature */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-lg overflow-hidden bg-[#06080A] border border-[#C8923A]/35 shrink-0">
                <img
                  src={BRAND_ASSETS.mpLogo}
                  alt="Mitesh Pujari MP signature mark"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover scale-110"
                />
              </div>
              <div>
                <p className="font-display text-lg font-semibold text-[#F8F8F6]">
                  {PERSONAL_INFO.name}
                </p>
                <p className="text-xs text-[#F8F8F6]/65">
                  {PERSONAL_INFO.degree} · {PERSONAL_INFO.collegeShort}
                </p>
              </div>
            </div>
            <p className="text-xs text-[#F8F8F6]/60 leading-relaxed max-w-sm">
              Privacy note: This static portfolio does not collect analytics,
              cookies, or third-party tracking data. Contact messages open
              directly in your email client.
            </p>
          </div>

          {/* Chapter Directory */}
          <div className="md:col-span-4">
            <p className="font-mono text-xs text-[#C8923A] mb-3">Directory</p>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm">
              {CHAPTERS.map((chapter) => (
                <li key={chapter.id}>
                  <a
                    href={`#${chapter.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(chapter.id);
                    }}
                    className="text-[#F8F8F6]/75 hover:text-[#4ADEB2] transition-colors"
                  >
                    {chapter.navLabel}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Back to Entrance */}
          <div className="md:col-span-3 flex flex-col items-start md:items-end justify-between gap-6">
            <div className="flex items-center gap-3">
              <a
                href={PERSONAL_INFO.social.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="h-10 w-10 rounded-lg border border-white/15 inline-flex items-center justify-center text-[#F8F8F6]/80 hover:text-white hover:border-[#136F52] hover:bg-[#136F52]/25 transition-colors"
              >
                <GitHubIcon className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.social.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="h-10 w-10 rounded-lg border border-white/15 inline-flex items-center justify-center text-[#F8F8F6]/80 hover:text-white hover:border-[#136F52] hover:bg-[#136F52]/25 transition-colors"
              >
                <LinkedInIcon className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.social.email}`}
                aria-label="Send email"
                className="h-10 w-10 rounded-lg border border-white/15 inline-flex items-center justify-center text-[#F8F8F6]/80 hover:text-white hover:border-[#136F52] hover:bg-[#136F52]/25 transition-colors"
              >
                <EmailIcon className="w-4 h-4" />
              </a>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-2 text-xs font-mono text-[#C8923A] hover:text-white transition-colors cursor-pointer"
            >
              <span>Back to Entrance</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#F8F8F6]/55">
          <p>
            &copy; {new Date().getFullYear()} {PERSONAL_INFO.name}. All
            verified project rights reserved.
          </p>
          <p className="font-mono">{PERSONAL_INFO.social.email}</p>
        </div>
      </div>
    </footer>
  );
}
