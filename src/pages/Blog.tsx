import { WaterGame } from '@/src/components/WaterGame';

export function Blog() {
  return (
    <div className="w-full pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
      <div className="text-center mb-8">
        <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">Interactive Games</h1>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg">Take a break, challenge your reflexes, and Catch The Water Drops!</p>
      </div>
      <WaterGame />
    </div>
  );
}
