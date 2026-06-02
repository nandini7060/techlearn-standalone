import { motion } from "framer-motion";

const items = [
  {
    label: "Live Workshop",
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80",
    colSpan: "md:col-span-2",
    height: "h-64",
  },
  {
    label: "Live Class",
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&q=80",
    colSpan: "md:col-span-1",
    height: "h-64",
  },
  {
    label: "Hackathon",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&q=80",
    colSpan: "md:col-span-1",
    height: "h-72",
  },
  {
    label: "Mentorship",
    image: "https://images.unsplash.com/photo-1543269865-cbf427effbad?w=600&q=80",
    colSpan: "md:col-span-1",
    height: "h-72",
  },
  {
    label: "Career Fair",
    image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=600&q=80",
    colSpan: "md:col-span-1",
    height: "h-72",
  },
  {
    label: "Campus Drive",
    image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=900&q=80",
    colSpan: "md:col-span-3",
    height: "h-64",
  },
];

export function Insights() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        <div className="text-center mb-4">
          <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            Behind the Scenes
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">Our Insights</h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            A glimpse into the TechLearn community — workshops, live sessions, and campus events.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12 auto-rows-min">
          {items.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className={`relative rounded-2xl overflow-hidden group ${item.height} ${item.colSpan}`}
            >
              <img
                src={item.image}
                alt={item.label}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent z-10" />
              <div className="absolute bottom-4 left-4 z-20">
                <span className="text-white font-bold text-lg tracking-wide drop-shadow">
                  {item.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
