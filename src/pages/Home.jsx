import Reveal from '../components/Reveal';

const Home = () => {
  return (
    <>
      {/* Header */}
      <header className='w-full px-8 py-6'>
        <nav className='max-w-7xl mx-auto flex items-center justify-between'>
          <a href='#' className='text-2xl font-sans font-bold tracking-wide'>
            Lester
          </a>

          <ul className='flex gap-8 text-sm font-medium'>
            <li className='cursor-pointer hover:text-gray-500 transition'>
              Home
            </li>
            <li className='cursor-pointer hover:text-gray-500 transition'>
              Projects
            </li>
            <li className='cursor-pointer hover:text-gray-500 transition'>
              Experiences
            </li>
          </ul>
        </nav>
      </header>

      {/* Hero Section */}
      <main className='max-w-7xl mx-auto px-8 mt-32'>
        <h1 className='text-4xl md:text-6xl font-bold leading-tight mb-6'>
          Hey there, I’m <span className='text-gray-500'>John Lester</span>
        </h1>

        <p className='text-lg md:text-xl text-gray-600 max-w-2xl'>
          I do Fullstack Development and I love crafting clean, modern
          interfaces that feel good to use.
        </p>
      </main>

      <section className='max-w-7xl mx-auto px-8 mt-40'>
        <h2 className='text-3xl md:text-4xl font-bold mb-6'>What do I help?</h2>

        <p className='text-gray-600 max-w-3xl mb-16 leading-relaxed'>
          I help you figure out the right solution and solve problems through
          digital modernization. I handle both Frontend and Backend to turn
          beautiful ideas into real, usable products. I’m adaptable with
          technologies, so feel free to openly discuss what you like — and what
          you don’t.
        </p>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-12'>
          {/* Frontend */}
          <div className='p-8 border rounded-2xl hover:shadow-lg transition'>
            <img
              src='/icons/frontend.svg'
              alt='Frontend Icon'
              className='w-12 h-12 mb-6'
            />
            <h3 className='text-xl font-semibold mb-3'>Frontend</h3>
            <p className='text-gray-600 text-sm leading-relaxed'>
              Clean layouts, modern UI, smooth interactions, and responsive
              designs that look great on any device.
            </p>
          </div>

          {/* Backend */}
          <div className='p-8 border rounded-2xl hover:shadow-lg transition'>
            <img
              src='/icons/backend.svg'
              alt='Backend Icon'
              className='w-12 h-12 mb-6'
            />
            <h3 className='text-xl font-semibold mb-3'>Backend</h3>
            <p className='text-gray-600 text-sm leading-relaxed'>
              Scalable APIs, secure authentication, databases, and cloud-ready
              architectures.
            </p>
          </div>

          {/* Fullstack */}
          <div className='p-8 border rounded-2xl hover:shadow-lg transition'>
            <img
              src='/icons/fullstack.svg'
              alt='Fullstack Icon'
              className='w-12 h-12 mb-6'
            />
            <h3 className='text-xl font-semibold mb-3'>Fullstack</h3>
            <p className='text-gray-600 text-sm leading-relaxed'>
              End-to-end solutions that connect beautiful interfaces with
              powerful systems behind the scenes.
            </p>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className='max-w-7xl mx-auto px-8 mt-40'>
        <h2 className='text-3xl md:text-4xl font-bold mb-16'>
          My Work Experiences
        </h2>

        <div className='space-y-16'>
          <Reveal delay={0.1}>
            {/* Tekkio */}
            <div className='flex flex-col md:flex-row gap-8'>
              <div className='md:w-1/4 text-sm text-gray-500'>
                Apr 2025 — Present
              </div>
              <div className='md:w-3/4 border-l pl-8'>
                <h3 className='text-xl font-semibold'>
                  Backend Developer (Freelance)
                </h3>
                <p className='text-gray-600 mb-4'>Tekkio LLC</p>
                <p className='text-gray-600 leading-relaxed'>
                  Developed and optimized smart contracts using Rust and the
                  Anchor framework, improving performance and security through
                  memory-safe design.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            {/* WeSupport */}
            <div className='flex flex-col md:flex-row gap-8'>
              <div className='md:w-1/4 text-sm text-gray-500'>
                Jan 2025 — Mar 2025
              </div>
              <div className='md:w-3/4 border-l pl-8'>
                <h3 className='text-xl font-semibold'>Fullstack Developer</h3>
                <p className='text-gray-600 mb-4'>WeSupport Inc. (Cignal TV)</p>
                <p className='text-gray-600 leading-relaxed'>
                  Designed and built a CMS from scratch, managing UI, APIs, and
                  integrations for scalable content delivery.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.3}>
            {/* Vantage */}
            <div className='flex flex-col md:flex-row gap-8'>
              <div className='md:w-1/4 text-sm text-gray-500'>
                May 2024 — Dec 2024
              </div>
              <div className='md:w-3/4 border-l pl-8'>
                <h3 className='text-xl font-semibold'>
                  Data Entry Specialist (Freelance)
                </h3>
                <p className='text-gray-600 mb-4'>Vantage-LLC</p>
                <p className='text-gray-600 leading-relaxed'>
                  Handled sensitive international data and produced accurate,
                  structured reports with strong attention to detail.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Repeat same pattern for Accenture & Manila City Hall */}
        </div>
      </section>

      <section className='max-w-7xl mx-auto px-8 mt-40 mb-40'>
        <h2 className='text-3xl md:text-4xl font-bold mb-16'>
          Projects I’ve done
        </h2>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-12'>
          {/* Project Card */}
          <div className='group relative overflow-hidden rounded-2xl border cursor-pointer'>
            <img
              src='/projects/project-1.jpg'
              alt='Project One'
              className='w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110'
            />
            <div className='absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex items-center justify-center'>
              <span className='text-white text-lg font-semibold'>
                SaaS Landing Page
              </span>
            </div>
          </div>

          <div className='group relative overflow-hidden rounded-2xl border cursor-pointer'>
            <img
              src='/projects/project-2.jpg'
              alt='Project Two'
              className='w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110'
            />
            <div className='absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex items-center justify-center'>
              <span className='text-white text-lg font-semibold'>
                E-commerce UI
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
