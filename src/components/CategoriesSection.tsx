import menswearImg from "@/assets/menswear.jpg";
import womenswearImg from "@/assets/womenswear.jpg";
import kidswearImg from "@/assets/kidswear.jpg";

const categories = [
  {
    title: "Menswear",
    desc: "Sophisticated woven shirts, trousers, and outerwear crafted for the modern gentleman.",
    img: menswearImg,
  },
  {
    title: "Womenswear",
    desc: "Elegant dresses, blouses, and tailored wovens designed with grace and precision.",
    img: womenswearImg,
  },
  {
    title: "Kidswear",
    desc: "Durable, comfortable, and stylish woven playwear that kids love and parents trust.",
    img: kidswearImg,
  },
];

const CategoriesSection = () => (
  <section id="categories" className="py-24 bg-secondary">
    <div className="container mx-auto px-4 lg:px-8">
      <div className="text-center mb-16">
        <p className="text-sm uppercase tracking-[0.2em] text-accent font-medium mb-4">
          Our Collections
        </p>
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary">
          Product Categories
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {categories.map((cat) => (
          <div
            key={cat.title}
            className="group bg-background rounded overflow-hidden border border-border hover:shadow-lg transition-shadow duration-300"
          >
            <div className="overflow-hidden h-80">
              <img
                src={cat.img}
                alt={cat.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
                width={800}
                height={1000}
              />
            </div>
            <div className="p-6">
              <h3 className="font-heading text-xl font-semibold text-primary mb-2">
                {cat.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {cat.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default CategoriesSection;
