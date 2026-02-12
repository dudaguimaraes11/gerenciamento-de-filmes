import 'dotenv/config';
import pkg from '@prisma/client';
const { PrismaClient } = pkg;
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log('🌱 Iniciando seed...');

await prisma.movie.createMany({
    data: [
      {
        title: "Interestelar",
        description: "Exploração espacial em busca de um novo lar para a humanidade.",
        duration: 169,
        genre: "Ficção Científica",
        rating: 8.60
      },
      {
        title: "O Poderoso Chefão",
        description: "História da família mafiosa Corleone.",
        duration: 175,
        genre: "Drama",
        rating: 9.20
      },
      {
        title: "Vingadores: Ultimato",
        description: "Os heróis se unem para derrotar Thanos.",
        duration: 181,
        genre: "Ação",
        rating: 8.40
      },
      {
        title: "Parasita",
        description: "Duas famílias de classes sociais diferentes se envolvem.",
        duration: 132,
        genre: "Suspense",
        rating: 8.50
      },
      {
        title: "Titanic",
        description: "Romance durante o naufrágio do Titanic.",
        duration: 195,
        genre: "Romance",
        rating: 7.90
      },
      {
        title: "Coringa",
        description: "A origem do vilão mais famoso de Gotham.",
        duration: 122,
        genre: "Drama",
        rating: 8.40
      },
      {
        title: "Toy Story",
        description: "Brinquedos ganham vida quando humanos não estão por perto.",
        duration: 81,
        genre: "Animação",
        rating: 8.30
      },
      {
        title: "Matrix",
        description: "Um hacker descobre a verdade sobre a realidade.",
        duration: 136,
        genre: "Ficção Científica",
        rating: 8.70
      },
      {
        title: "O Rei Leão",
        description: "A jornada de Simba para se tornar rei.",
        duration: 88,
        genre: "Animação",
        rating: 8.50
      },
      {
        title: "Gladiador",
        description: "Um general romano busca vingança.",
        duration: 155,
        genre: "Ação",
        rating: 8.50
      }
    ],
  });

  console.log('✅ Seed concluído!');
}

main()
    .catch((e) => {
        console.error('❌ Erro no seed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });