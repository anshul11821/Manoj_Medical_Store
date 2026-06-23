// Seed script — inserts a few realistic sample products so the site works immediately.
// Run with: npm run db:seed
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const products = [
  {
    name: "Paracetamol 500mg Tablets",
    category: "Medicine",
    brand: "Calpol",
    description:
      "Effective relief from fever and mild to moderate pain such as headache, body ache and toothache.",
    price: 18,
    mrp: 25,
    stockQuantity: 120,
    unit: "1 strip of 10 tablets",
    imageUrl:
      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&q=80",
    prescriptionRequired: false,
    expiryDate: new Date("2026-12-31"),
  },
  {
    name: "Amoxicillin 250mg Capsules",
    category: "Medicine",
    brand: "Mox",
    description:
      "Antibiotic used to treat a range of bacterial infections. Take only as prescribed by your doctor.",
    price: 65,
    mrp: 80,
    stockQuantity: 40,
    unit: "1 strip of 10 capsules",
    imageUrl:
      "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=600&q=80",
    prescriptionRequired: true,
    expiryDate: new Date("2026-08-31"),
  },
  {
    name: "Dettol Antiseptic Liquid",
    category: "Personal Care",
    brand: "Dettol",
    description:
      "Trusted antiseptic disinfectant for first aid, personal hygiene and home protection against germs.",
    price: 95,
    mrp: 115,
    stockQuantity: 60,
    unit: "250 ml bottle",
    imageUrl:
      "https://images.unsplash.com/photo-1585435557343-3b092031a831?w=600&q=80",
    prescriptionRequired: false,
  },
  {
    name: "Tata Salt",
    category: "Grocery",
    brand: "Tata",
    description: "Vacuum evaporated iodised salt for everyday cooking.",
    price: 28,
    mrp: 30,
    stockQuantity: 200,
    unit: "1 kg pack",
    imageUrl:
      "https://images.unsplash.com/photo-1518110925495-b37e912c5b1f?w=600&q=80",
    prescriptionRequired: false,
  },
  {
    name: "Cerelac Baby Cereal (Wheat)",
    category: "Baby Care",
    brand: "Nestle",
    description:
      "Stage 1 infant cereal with milk and wheat. Fortified with iron and essential nutrients for 6+ months.",
    price: 175,
    mrp: 199,
    stockQuantity: 25,
    unit: "300g pack",
    imageUrl:
      "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=600&q=80",
    prescriptionRequired: false,
    expiryDate: new Date("2026-10-15"),
  },
  {
    name: "Vicks VapoRub",
    category: "Personal Care",
    brand: "Vicks",
    description:
      "Topical ointment that relieves cough, cold, blocked nose and body ache. Out of stock sample item.",
    price: 145,
    mrp: 160,
    stockQuantity: 0,
    unit: "50g jar",
    imageUrl:
      "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=600&q=80",
    prescriptionRequired: false,
  },
];

async function main() {
  console.log("Seeding products...");
  // Clear existing products so re-running the seed gives a clean state.
  await prisma.product.deleteMany();
  for (const p of products) {
    await prisma.product.create({ data: p });
  }
  console.log(`Seeded ${products.length} products.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
