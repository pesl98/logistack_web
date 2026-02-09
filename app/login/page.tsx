import { ButtonLink } from '@/components/ui/button'

export default function LoginPage() {
  return (
    <main id="main-content">
      <div className="min-h-[calc(100vh-72px)] flex items-center justify-center py-20">
        <div className="w-full max-w-md px-5">
          <div className="text-center mb-10">
            <span className="font-serif text-[2rem] leading-none tracking-tight text-text-primary">LogiStack</span>
            <h1 className="font-serif text-heading-lg text-text-primary mt-4">Client Portal</h1>
            <p className="font-sans text-body-sm text-text-secondary mt-2">
              Access project dashboards, documentation, and agent monitoring.
            </p>
          </div>

          <form className="space-y-5">
            <div>
              <label className="block font-sans text-label-md uppercase text-text-secondary mb-2">Email</label>
              <input
                type="email"
                placeholder="your@company.com"
                className="w-full h-12 px-4 bg-white border border-gray-200 rounded-input font-sans text-body-md text-text-primary focus:border-accent outline-none transition-colors duration-fast placeholder:text-gray-500"
              />
            </div>
            <div>
              <label className="block font-sans text-label-md uppercase text-text-secondary mb-2">Password</label>
              <input
                type="password"
                placeholder="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"
                className="w-full h-12 px-4 bg-white border border-gray-200 rounded-input font-sans text-body-md text-text-primary focus:border-accent outline-none transition-colors duration-fast placeholder:text-gray-500"
              />
            </div>
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 accent-accent" />
                <span className="font-sans text-body-sm text-text-secondary">Remember me</span>
              </label>
              <a href="/contact" className="font-sans text-body-sm text-text-secondary hover:text-accent transition-colors duration-fast">
                Forgot password?
              </a>
            </div>
            <button
              type="submit"
              className="w-full h-12 rounded-button bg-accent text-black font-sans text-label-lg uppercase tracking-[0.06em] hover:bg-accent-hover hover:-translate-y-px transition-all duration-fast"
            >
              Sign In
            </button>
          </form>

          <p className="font-sans text-body-sm text-text-tertiary text-center mt-8">
            Don&apos;t have an account?{' '}
            <a href="/contact" className="text-text-primary hover:text-accent transition-colors duration-fast">
              Contact us
            </a>{' '}
            to get access.
          </p>
        </div>
      </div>
    </main>
  )
}
