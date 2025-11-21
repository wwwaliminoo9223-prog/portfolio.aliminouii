import { db } from "./db";
import { admins, projects } from "@shared/schema";
import bcrypt from "bcrypt";
import { eq } from "drizzle-orm";

async function seed() {
  console.log("🌱 Seeding database...");

  // Seed admin user
  const adminEmail = "www.aliminoo9223@gmail.com";
  const adminPassword = "aliminoo9223";
  
  // Check if admin already exists
  const [existingAdmin] = await db.select().from(admins).where(eq(admins.email, adminEmail));
  
  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash(adminPassword, 10);
    await db.insert(admins).values({
      email: adminEmail,
      passwordHash,
      role: "admin",
    });
    console.log("✅ Admin user created");
  } else {
    console.log("ℹ️  Admin user already exists");
  }

  // Seed initial projects
  const existingProjects = await db.select().from(projects);
  
  if (existingProjects.length === 0) {
    await db.insert(projects).values([
      {
        title: "Music Download Platform",
        description: "A streamlined music distribution platform featuring responsive audio players and categorized song libraries.",
        tags: ["HTML/CSS", "JavaScript", "Audio API", "Responsive"],
        imageUrl: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=800",
        demoLink: "https://wwwaliminoo9223-prog.github.io/my-song/",
        githubLink: "https://github.com/wwwaliminoo9223-prog/my-song",
        aiFeature: "Smart Audio Recommendation",
        sortOrder: 1,
      },
      {
        title: "Lux Beauty Store",
        description: "Elegant cosmetics e-commerce interface with product filtering, gallery sliders, and a sophisticated visual design.",
        tags: ["React", "Tailwind CSS", "E-commerce", "UI Design"],
        imageUrl: "https://images.unsplash.com/photo-1522335789203-abd6523f4374?auto=format&fit=crop&q=80&w=800",
        demoLink: "https://wwwaliminoo9223-prog.github.io/my-lux-beauty/",
        githubLink: "https://github.com/wwwaliminoo9223-prog/my-lux-beauty",
        aiFeature: "Virtual Try-On Integration",
        sortOrder: 2,
      },
      {
        title: "Pro Sport Shop",
        description: "Dynamic sports equipment store featuring inventory grids, detailed product views, and a high-energy athletic aesthetic.",
        tags: ["JavaScript", "CSS Grid", "Responsive", "Retail"],
        imageUrl: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&q=80&w=800",
        demoLink: "https://wwwaliminoo9223-prog.github.io/sport-shop/",
        githubLink: "https://github.com/wwwaliminoo9223-prog/sport-shop",
        aiFeature: "Performance Gear Matching",
        sortOrder: 3,
      },
    ]);
    console.log("✅ Initial projects seeded");
  } else {
    console.log("ℹ️  Projects already exist");
  }

  console.log("🎉 Seeding completed!");
  process.exit(0);
}

seed().catch((error) => {
  console.error("❌ Seeding failed:", error);
  process.exit(1);
});
