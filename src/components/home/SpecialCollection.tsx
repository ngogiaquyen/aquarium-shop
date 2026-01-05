import { motion } from 'framer-motion';
import Image from 'next/image';

const collectionImages = [
  'https://cdn11.bigcommerce.com/s-15h88fcyw7/product_images/uploaded_images/aquarium.jpg',
  'https://m.media-amazon.com/images/I/B19F0yex8GL.png',
];

export default function SpecialCollection() {
  return (
    <section className="py-12 bg-gradient-to-r from-teal-600 to-blue-700 text-white">
      <div className="container mx-auto px-4 content-max-width">
        <h2 className="text-3xl font-bold text-center mb-10">Bộ Sưu Tập Đặc Biệt</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {collectionImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="rounded-2xl overflow-hidden shadow-2xl"
            >
              <Image src={img} alt="Bộ sưu tập" width={800} height={500} className="w-full object-cover" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}