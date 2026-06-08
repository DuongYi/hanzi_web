import React from "react";
import Link from "next/link";

export default function PrivacyPolicy() {
  const currentDate = new Date().toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric"
  });

  return (
    <div className="gradient-bg min-h-screen flex flex-col font-sans">
      {/* Header */}
      <header className="sticky top-0 z-50 glass border-b border-card-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-brand-red flex items-center justify-center text-white font-bold text-xl shadow-md group-hover:scale-105 transition-transform">
              汉
            </div>
            <div>
              <span className="font-display font-extrabold text-xl tracking-tight text-foreground">
                Hanzi
              </span>
              <span className="ml-1.5 px-2 py-0.5 text-[10px] font-semibold bg-brand-red/10 text-brand-red rounded-full">
                App
              </span>
            </div>
          </Link>
          
          <div>
            <Link href="/" className="btn-secondary !min-h-[40px] !py-2 !px-4 !text-sm">
              Back to Home
            </Link>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow py-12 sm:py-20 px-4">
        <div className="max-w-3xl mx-auto">
          
          {/* Back Button Link */}
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-red hover:underline mb-8">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
            </svg>
            Back to home
          </Link>

          {/* Privacy Article Card */}
          <article className="glass-premium rounded-3xl p-8 sm:p-12 border border-card-border shadow-xl">
            
            <div className="border-b border-card-border pb-6 mb-8">
              <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-foreground mb-2">
                Privacy Policy for Hanzi App
              </h1>
              <p className="text-xs text-muted-text">
                Last updated: {currentDate} | Effective Date: {currentDate}
              </p>
            </div>

            <div className="flex flex-col gap-6 text-sm text-foreground/90 leading-relaxed font-normal">
              
              <section className="flex flex-col gap-3">
                <h2 className="font-display font-bold text-xl text-foreground">
                  1. Overview & Commitment
                </h2>
                <p>
                  We respect your privacy and are committed to protecting it. This Privacy Policy explains how we handle your data when you use the <strong>Hanzi</strong> mobile application. 
                </p>
                <p>
                  Unlike typical modern apps that store user profiles in remote database clouds, Hanzi is engineered as an <strong>offline-first</strong> application. This means we design the application to function entirely within your local device ecosystem, preserving maximum digital privacy.
                </p>
              </section>

              <section className="flex flex-col gap-3 border-t border-card-border/50 pt-6">
                <h2 className="font-display font-bold text-xl text-foreground">
                  2. Personal Information We Do NOT Collect
                </h2>
                <p>
                  <strong>We do not collect, store, or share any personal identity information.</strong>
                </p>
                <ul className="list-disc list-inside pl-2 space-y-1 text-muted-text">
                  <li>No Email or Phone registration is required to use the app.</li>
                  <li>No cloud backup profiles containing name, age, or demographics are created.</li>
                  <li>No tracking algorithms or analytical identifiers track your location.</li>
                </ul>
                <p>
                  All learning statistics, streak parameters, and custom dictionary lists are stored purely inside your device's private sandboxed database.
                </p>
              </section>

              <section className="flex flex-col gap-3 border-t border-card-border/50 pt-6">
                <h2 className="font-display font-bold text-xl text-foreground">
                  3. Hardware & Storage Permissions Required
                </h2>
                <p>
                  To provide rich educational functionality, Hanzi requests permissions to interact with specific device systems. These systems are used as follows:
                </p>

                <div className="mt-2 flex flex-col gap-4">
                  {/* Mic Permission */}
                  <div className="p-4 rounded-xl bg-brand-red/5 border border-brand-red/10 flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-brand-red/15 text-brand-red flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"></path>
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-display font-semibold text-foreground text-sm">Microphone Access</h4>
                      <p className="text-xs text-muted-text mt-1 leading-normal">
                        Used solely to capture your voice for active pronunciation exercises. The audio waves are evaluated immediately on-device using local speech recognition frameworks (such as Apple's SFSpeechRecognizer). Voice data is <strong>never</strong> recorded, saved, or uploaded to any remote server.
                      </p>
                    </div>
                  </div>

                  {/* Storage Permission */}
                  <div className="p-4 rounded-xl bg-brand-gold/5 border border-brand-gold/10 flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-brand-gold/15 text-brand-gold flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-display font-semibold text-foreground text-sm">Internal Device Storage</h4>
                      <p className="text-xs text-muted-text mt-1 leading-normal">
                        Used to save, load, and cache custom vocabulary packages imported by the user (using structured JSON formats). This data remains strictly in your app's sandboxed storage and cannot be read by other applications.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              <section className="flex flex-col gap-3 border-t border-card-border/50 pt-6">
                <h2 className="font-display font-bold text-xl text-foreground">
                  4. Third-Party Services
                </h2>
                <p>
                  Because Hanzi functions entirely offline without a centralized backend, we do not integrate with third-party tracking, analytical pipelines (like Firebase Analytics or Flurry), or external advertisement modules (like Google AdMob). There is zero data sharing with third-party brokers.
                </p>
              </section>

              <section className="flex flex-col gap-3 border-t border-card-border/50 pt-6">
                <h2 className="font-display font-bold text-xl text-foreground">
                  5. Children's Privacy
                </h2>
                <p>
                  Our services do not address anyone under the age of 13. We do not knowingly collect personally identifiable information from children. Since we collect no data at all, parents can rest assured that their child's language learning environment remains completely private.
                </p>
              </section>

              <section className="flex flex-col gap-3 border-t border-card-border/50 pt-6">
                <h2 className="font-display font-bold text-xl text-foreground">
                  6. Contact & Data Deletion
                </h2>
                <p>
                  As all data is stored locally on your device, you can delete your data at any time by:
                </p>
                <ol className="list-decimal list-inside pl-2 space-y-1 text-muted-text">
                  <li>Deleting specific vocabulary decks within the app configuration panel.</li>
                  <li>Uninstalling the Hanzi application from your iOS/Android device, which automatically purges the local sandboxed container.</li>
                </ol>
                <p className="mt-2">
                  If you have questions regarding this policy or need clarification on permissions, please contact us:
                </p>
                <p className="font-semibold text-brand-red">
                  Email: <a href="mailto:support@hanziapp.com" className="hover:underline">support@hanziapp.com</a>
                </p>
              </section>

            </div>
          </article>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-card-border bg-background py-10 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-brand-red flex items-center justify-center text-white font-bold text-sm">
              汉
            </div>
            <span className="font-display font-extrabold text-sm text-foreground">Hanzi</span>
          </div>

          <p className="text-xs text-muted-text">
            &copy; {new Date().getFullYear()} Hanzi. All rights reserved.
          </p>

          <div className="flex items-center gap-6 text-xs font-semibold text-muted-text">
            <Link href="/" className="hover:text-brand-red transition-colors">
              Home & Support
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
