import SectionHead from "../SectionHead";

export default function AccessoriesSection({ accessories }) {
  return (
    <section className="bg-white text-inklight py-12 md:py-16 border-t border-linelight">
      <div className="shell">
        <SectionHead
          tone="light"
          eyebrow="Accessories"
          title="Solar accessories"
          sub="Protection, switching and sensing components supplied alongside your solar and pumping system."
        />
        <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 mt-10">
          {accessories.map((item) => (
            <li key={item.id || item.name}>
              <div className="aspect-square bg-paper rounded-xl p-5 flex items-center justify-center">
                <img src={item.img} alt={item.name} loading="lazy" className="w-full h-full object-contain" />
              </div>
              <h3 className="font-display font-medium mt-4">{item.name}</h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
