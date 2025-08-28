"use client";
import SplitText from "@/components/reactbits/SplitText/SplitText";

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="flex flex-col items-center justify-center min-h-screen text-center">
        <SplitText
          text="Our Services"
          className="text-7xl md:text-8xl font-extrabold text-center text-primary tracking-wide"
        />
        <p className="mt-4 text-xl text-gray-600">
          Discover the range of services we offer to meet your needs.
        </p>
        <ul className="mt-6 text-lg text-gray-800 list-disc list-inside">
          <li>Service 1</li>
          <li>Service 2</li>
          <li>Service 3</li>
        </ul>
      </div>
    </div>
  );
}