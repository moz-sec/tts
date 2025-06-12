import { FaGlobe, FaSlidersH, FaVolumeUp } from "react-icons/fa";

const features = [
  {
    icon: <FaGlobe className="text-blue-500 text-3xl mb-2" />,
    title: "Multiple Languages",
    desc: "Support for a wide range of languages, allowing you to reach a global audience.",
  },
  {
    icon: <FaSlidersH className="text-blue-500 text-3xl mb-2" />,
    title: "Customizable Voices",
    desc: "Adjust voice parameters like speed, pitch, and volume to create the perfect sound.",
  },
  {
    icon: <FaVolumeUp className="text-blue-500 text-3xl mb-2" />,
    title: "High-Quality Audio",
    desc: "Enjoy crystal-clear audio output that sounds natural and engaging.",
  },
];

const Features = () => (
  <section className="max-w-5xl mx-auto my-12 px-4">
    <h2 className="text-xl font-semibold mb-6 text-gray-800">Features</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {features.map((feature, idx) => (
        <div
          key={idx}
          className="bg-white rounded-xl shadow p-6 flex flex-col items-center text-center border"
        >
          {feature.icon}
          <div className="font-semibold mb-1">{feature.title}</div>
          <div className="text-gray-500 text-sm">{feature.desc}</div>
        </div>
      ))}
    </div>
  </section>
);

export default Features;
