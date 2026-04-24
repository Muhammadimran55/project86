import Image from 'next/image';
import hero from '../../public/hero.jpg';

const Home = () => {
  return (
    <div className="space-y-24">

      {/* Hero Section */}
      <section className="relative w-full h-[75vh] flex items-center justify-center bg-gray-900 text-white rounded-lg overflow-hidden shadow-lg">
        <Image
          src={hero}
          alt="Hero"
          layout="fill"
          objectFit="cover"
          className="opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black opacity-70"></div>
        <div className="relative z-10 text-center px-6 max-w-3xl">
          <h1 className="text-5xl font-extrabold mb-4 leading-tight">
            Crafting Modern Web Experiences
          </h1>
          <p className="text-lg mb-6 text-gray-200">
            Build blazing fast, SEO-friendly, and beautiful websites with Next.js 15, TypeScript, and Tailwind CSS.
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-3 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us?</h2>
        <div className="grid gap-8 md:grid-cols-3">

          <div className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-xl transition">
            <div className="text-5xl mb-4">⚡</div>
            <h3 className="text-xl font-semibold mb-2">Lightning Fast</h3>
            <p className="text-gray-600">Powered by server-side rendering and static site generation for speed.</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-xl transition">
            <div className="text-5xl mb-4">🎨</div>
            <h3 className="text-xl font-semibold mb-2">Beautiful UI</h3>
            <p className="text-gray-600">Tailwind CSS gives your site a clean and responsive modern look.</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-xl transition">
            <div className="text-5xl mb-4">🛠️</div>
            <h3 className="text-xl font-semibold mb-2">Developer Friendly</h3>
            <p className="text-gray-600">Built with TypeScript and Next.js 15 App Router for scalable apps.</p>
          </div>

        </div>
      </section>

    </div>
  );
};

export default Home;
