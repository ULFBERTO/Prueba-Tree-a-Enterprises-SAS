import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { connectDB } from '../config/db';
import { Product } from '../models/Product';
import { User } from '../models/User';

const CATEGORIES = ['Electrónicos', 'Ropa', 'Hogar', 'Alimentos', 'Deportes'] as const;

const seedProducts = [
  { title: 'Laptop Pro 15"', description: 'Laptop de alto rendimiento para profesionales', price: 1299.99, category: 'Electrónicos', images: ['https://picsum.photos/seed/laptop/400/300'], stock: 15 },
  { title: 'Smartphone Galaxy X', description: 'Teléfono inteligente con cámara de 108MP', price: 799.99, category: 'Electrónicos', images: ['https://picsum.photos/seed/phone/400/300'], stock: 30 },
  { title: 'Auriculares Inalámbricos', description: 'Cancelación de ruido activa, 30h batería', price: 199.99, category: 'Electrónicos', images: ['https://picsum.photos/seed/headphones/400/300'], stock: 50 },
  { title: 'Monitor 4K 27"', description: 'Panel IPS con HDR400 y 144Hz', price: 449.99, category: 'Electrónicos', images: ['https://picsum.photos/seed/monitor/400/300'], stock: 20 },
  { title: 'Camiseta Deportiva Dry-Fit', description: 'Tejido transpirable para entrenamiento intenso', price: 29.99, category: 'Ropa', images: ['https://picsum.photos/seed/shirt/400/300'], stock: 100 },
  { title: 'Chaqueta Impermeable', description: 'Resistente al agua, ideal para montaña', price: 89.99, category: 'Ropa', images: ['https://picsum.photos/seed/jacket/400/300'], stock: 45 },
  { title: 'Jeans Slim Fit', description: 'Denim premium con elastano para mayor comodidad', price: 59.99, category: 'Ropa', images: ['https://picsum.photos/seed/jeans/400/300'], stock: 80 },
  { title: 'Zapatillas Running X200', description: 'Amortiguación superior para largas distancias', price: 119.99, category: 'Deportes', images: ['https://picsum.photos/seed/shoes/400/300'], stock: 60 },
  { title: 'Mochila Camping 45L', description: 'Resistente al agua con armazón ergonómico', price: 79.99, category: 'Deportes', images: ['https://picsum.photos/seed/backpack/400/300'], stock: 35 },
  { title: 'Bicicleta de Montaña', description: '21 velocidades, frenos de disco hidráulicos', price: 599.99, category: 'Deportes', images: ['https://picsum.photos/seed/bike/400/300'], stock: 8 },
  { title: 'Sofá 3 Plazas', description: 'Tapizado en tela antimancha, estructura madera', price: 699.99, category: 'Hogar', images: ['https://picsum.photos/seed/sofa/400/300'], stock: 5 },
  { title: 'Cafetera Espresso', description: 'Bomba de 15 bares, vaporizador de leche', price: 149.99, category: 'Hogar', images: ['https://picsum.photos/seed/coffee/400/300'], stock: 25 },
  { title: 'Set de Sartenes Antiadherentes', description: '3 piezas, aptas para todo tipo de cocinas', price: 69.99, category: 'Hogar', images: ['https://picsum.photos/seed/pans/400/300'], stock: 40 },
  { title: 'Aceite de Oliva Extra Virgen', description: 'Prensado en frío, 750ml, primera extracción', price: 12.99, category: 'Alimentos', images: ['https://picsum.photos/seed/olive/400/300'], stock: 200 },
  { title: 'Café Arábica Orgánico 500g', description: 'Tostado medio, origen Colombia', price: 18.99, category: 'Alimentos', images: ['https://picsum.photos/seed/coffee2/400/300'], stock: 150 },
];

const seedUsers = [
  { email: 'admin@dashboard.com', password: 'Admin1234!', name: 'Administrador', role: 'ADMIN' as const },
  { email: 'user@dashboard.com', password: 'User1234!', name: 'Usuario Demo', role: 'USER' as const },
];

export const seedDatabase = async (): Promise<void> => {
  try {
    console.log('🌱 Iniciando verificación de seed...');

    const userCount = await User.countDocuments();
    if (userCount > 0) {
      console.log('✅ Base de datos ya poblada. Se omitirá el seed automático.');
      return;
    }

    // Limpiar colecciones
    await Promise.all([Product.deleteMany({}), User.deleteMany({})]);
    console.log('🗑️  Colecciones limpiadas');

    // Crear productos con fechas distribuidas en los últimos 3 meses
    const productsToCreate = seedProducts.map((p, index) => ({
      ...p,
      status: 'active' as const,
      sku: `SKU-${String(index + 1).padStart(4, '0')}`,
      creationAt: new Date(Date.now() - (index * 6 * 24 * 60 * 60 * 1000)), // cada 6 días hacia atrás
    }));

    await Product.insertMany(productsToCreate);
    console.log(`✅ ${productsToCreate.length} productos creados`);

    // Crear usuarios (el hook pre-save hace el hash)
    for (const userData of seedUsers) {
      const user = new User(userData);
      await user.save();
      console.log(`👤 Usuario creado: ${userData.email} [${userData.role}]`);
    }

    console.log('\n📋 CREDENCIALES DE PRUEBA:');
    console.log('   ADMIN → admin@dashboard.com  / Admin1234!');
    console.log('   USER  → user@dashboard.com   / User1234!');
    console.log('\n✅ Seed completado exitosamente');

  } catch (error) {
    console.error('❌ Error en seed:', error);
    throw error;
  }
};

if (require.main === module) {
  connectDB().then(() => seedDatabase())
    .then(() => { mongoose.disconnect(); process.exit(0); })
    .catch((err) => { console.error(err); mongoose.disconnect(); process.exit(1); });
}
