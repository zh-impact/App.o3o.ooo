import Image from 'next/image'

export default function Home() {
  return (
    <div id="app">
      <section id="center">
        <div>
          <h1 className="text-4xl font-bold">App.o3o.ooo</h1>
          <p>Apps developed by o3o.</p>
        </div>
      </section>

      <div className="ticks"></div>

      <div className="p-12 border-t-1 border-gray-300 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
        <ul className="list-disc list-inside">
          <li className="text-black dark:text-zinc-50 hover:text-blue-700">
            <a
              href="https://github.com/zh-impact/block-clipper"
              target="_blank"
              rel="noopener noreferrer"
            >
              Block Clipper
            </a>
          </li>
        </ul>
      </div>

      <div className="ticks"></div>

      <section id="next-steps" className="hidden">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://www.typescriptlang.org" target="_blank">
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg className="button-icon" role="presentation" aria-hidden="true">
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg className="button-icon" role="presentation" aria-hidden="true">
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg className="button-icon" role="presentation" aria-hidden="true">
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg className="button-icon" role="presentation" aria-hidden="true">
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="h-40 border-t-1 border-gray-300"></div>

      <div className="ticks"></div>

      <section id="spacer" className="flex justify-center items-center">
        <p>© {new Date().getFullYear()} o3o.ooo. All rights reserved.</p>
      </section>

      <div className="hidden">
        <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
          <h1 className="text-4xl font-bold">App.o3o.ooo</h1>

          <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
            <h1 className="max-w-md text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
              Apps developed by o3o.
            </h1>
            <div className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
              <ul className="list-disc list-inside">
                <li className="text-black dark:text-zinc-50 hover:text-blue-700">
                  <a
                    href="https://github.com/zh-impact/block-clipper"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Block Clipper
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="hidden flex flex-col gap-4 text-base font-medium sm:flex-row">
            <a
              className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
              href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                className="dark:invert"
                src="/vercel.svg"
                alt="Vercel logomark"
                width={16}
                height={16}
              />
              Deploy Now
            </a>
            <a
              className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
              href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              target="_blank"
              rel="noopener noreferrer"
            >
              Documentation
            </a>
          </div>

          <div className="ticks"></div>

          <div className="text-base text-zinc-600 dark:text-zinc-400">
            <p>© {new Date().getFullYear()} o3o.ooo. All rights reserved.</p>
          </div>
        </main>
      </div>
    </div>
  )
}
