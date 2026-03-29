import mongoose from 'mongoose';

/**
 * Conecta a MongoDB usando la URI de variables de entorno.
 * Reintenta automáticamente si la conexión falla.
 */
export const connectDB = async (): Promise<void> => {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error('MONGODB_URI no está definida en las variables de entorno');
  }

  try {
    await mongoose.connect(uri);
    console.log('✅ MongoDB conectado exitosamente');
  } catch (error) {
    console.error('❌ Error conectando a MongoDB:', error);
    process.exit(1);
  }

  mongoose.connection.on('disconnected', () => {
    console.warn('⚠️  MongoDB desconectado');
  });

  mongoose.connection.on('error', (err) => {
    console.error('❌ Error en la conexión MongoDB:', err);
  });
};
