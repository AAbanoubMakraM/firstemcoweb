
'use client';



export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="mb-2">© {new Date().getFullYear()} EMCO. All rights reserved.</p>
        {/* <p className="text-sm text-gray-400">Built with Next.js & Tailwind CSS</p> */}
      </div>
    </footer>

    
  );
}