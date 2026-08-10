// components/sub/Heading.tsx
interface HeadingProps {
  text: string;
  subtitle?: string;
}

export default function Heading({ text, subtitle }: HeadingProps) {
  return (
    <div className="text-center mb-12">
      <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
        {text}
      </h2>
      {subtitle && (
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          {subtitle}
        </p>
      )}
      {/* Decorative line under heading */}
      <div className="w-20 h-1 bg-blue-500 mx-auto mt-4 rounded-full"></div>
    </div>
  );
}