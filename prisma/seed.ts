import { ProductStatus } from '@prisma/client';
import { prisma } from '../lib/db';

const categoriesData = [
  {
    name: 'Dubai Cherry Abayas',
    slug: 'dubai-cherry-abayas',
    image: '/images/burkaworld/slate-blue-floral.jpg',
  },
  {
    name: 'Shimmer Silk Luxury',
    slug: 'shimmer-silk-luxury',
    image: '/images/burkaworld/metallic-lilac-shimmer.jpg',
  },
  {
    name: 'Koti & Kimono Abayas',
    slug: 'koti-kimono-abayas',
    image: '/images/burkaworld/cherry-blossom-koti.jpg',
  },
  {
    name: 'Zari & Karchupi Party Wear',
    slug: 'zari-karchupi-party-wear',
    image: '/images/burkaworld/royal-blue-zari.jpg',
  },
  {
    name: 'Front-Zip Geometric Abayas',
    slug: 'geometric-zip-abayas',
    image: '/images/burkaworld/gold-stone-zip.jpg',
  },
  {
    name: 'Kids & Girls Modest Kurtis',
    slug: 'kids-girls-modest-kurtis',
    image: '/images/burkaworld/kids-kurti.jpg',
  },
];

const productsData = [
  {
    name: 'Royal Blue & Gold Zari Karchupi Dubai Abaya',
    price: 3850,
    categoryIndex: 3,
    image: '/images/burkaworld/royal-blue-zari.jpg',
    description: 'দুবাই চেরি ফ্যাব্রিক্সে তৈরি রয়েল ব্লু এবং গোল্ডেন জরি কারচুপি কাজের এক্সক্লুসিভ ডিজাইনার আবায়া। পার্টি ও বিশেষ অনুষ্ঠানের জন্য মানানসই।',
  },
  {
    name: 'Metallic Lilac Shimmer Silk Pearl Work Abaya',
    price: 4200,
    categoryIndex: 1,
    image: '/images/burkaworld/metallic-lilac-shimmer.jpg',
    description: 'প্রিমিয়াম শিমার সিল্কের ওপর মেটালিক লাইলাক কালার ও গোল্ডেন মুক্তার সুনিপুণ কারচুপি কাজের প্রিমিয়াম পার্টি আবায়া।',
  },
  {
    name: 'Cherry Blossom Embroidered Koti Style Abaya',
    price: 3450,
    categoryIndex: 2,
    image: '/images/burkaworld/cherry-blossom-koti.jpg',
    description: 'ব্ল্যাক প্রিমিয়াম ফেব্রিক্সে চেরি ব্লসম ফ্লোরাল এমব্রয়ডারি করা আধুনিক ডাবল লেয়ার কটি স্টাইল আবায়া।',
  },
  {
    name: 'Champagne Gold Stone Geometric Zip Abaya',
    price: 3200,
    categoryIndex: 4,
    image: '/images/burkaworld/gold-stone-zip.jpg',
    description: 'শ্যাম্পেন গোল্ড প্যানেল ও প্রিমিয়াম রাইনস্টোন বসানো মডার্ন ফ্রন্ট-জিপ দুবাই চেরি আবায়া।',
  },
  {
    name: 'Peach Greek Geometric Front-Zip Dubai Abaya',
    price: 2950,
    categoryIndex: 4,
    image: '/images/burkaworld/peach-geometric.jpg',
    description: 'গ্রিক জ্যামিতিক নকশা এবং পিচ কালার বর্ডারের স্মার্ট ক্যাজুয়াল ফ্রন্ট-জিপ দুবাই আবায়া।',
  },
  {
    name: 'Dusty Peach Shimmer Silk Handwork Abaya',
    price: 3950,
    categoryIndex: 1,
    image: '/images/burkaworld/dusty-peach-shimmer.jpg',
    description: 'ডাস্টি পিচ শিমার সিল্ক কাপড়ে সুনিপুণ ফ্লোরাল হ্যান্ড এমব্রয়ডারি ও পার্ল ওয়ার্ক ডিজাইনার আবায়া।',
  },
  {
    name: 'Pastel Ice Blue Shimmer Silk Floral Abaya',
    price: 4100,
    categoryIndex: 1,
    image: '/images/burkaworld/ice-blue-shimmer.jpg',
    description: 'পেস্টেল আইস ব্লু শিমার সিল্কে গোল্ডেন জারি ও মুক্তা বসানো আভিজাত্যপূর্ণ পার্টি আবায়া।',
  },
  {
    name: 'Slate Blue Floral Embroidered Dubai Cherry Abaya',
    price: 3150,
    categoryIndex: 0,
    image: '/images/burkaworld/slate-blue-floral.jpg',
    description: 'স্লিট ব্লু টেক্সচার্ড দুবাই চেরি ফেব্রিক্সে কাঁধ ও হাতায় ফ্লোরাল এমব্রয়ডারি করা ক্লাসিক আবায়া।',
  },
  {
    name: 'Lavender Purple Shimmer Silk Royal Abaya',
    price: 4250,
    categoryIndex: 1,
    image: '/images/burkaworld/lavender-purple-shimmer.jpg',
    description: 'ল্যাভেন্ডার পার্পল শিমার সিল্কে নিখুঁত কারচুপি ও জড়ির কাজে প্রস্তুত রাজকীয় ডিজাইনার পার্টি আবায়া।',
  },
  {
    name: 'Kids Pastel Mint Floral Lace Kurti Dress',
    price: 1650,
    categoryIndex: 5,
    image: '/images/burkaworld/kids-kurti.jpg',
    description: 'ছোট মেয়েদের জন্য সফট কটন ও লিনেন কাপড়ে তৈরি প্যাস্টেল মিন্ট ফ্লোরাল এমব্রয়ডারি লেইসযুক্ত কুর্তি ড্রেস।',
  },
];

async function main() {
  console.log('Start seeding BURKA WORLD data...');

  // Clean up existing data
  await prisma.productVariant.deleteMany({});
  await prisma.product.deleteMany({});
  await prisma.category.deleteMany({});

  // 1. Create Categories
  console.log('Creating Categories...');
  const createdCategories = [];
  for (const cat of categoriesData) {
    const category = await prisma.category.create({
      data: {
        name: cat.name,
        slug: cat.slug,
        image: cat.image,
      },
    });
    createdCategories.push(category);
    console.log(`Created category: ${category.name}`);
  }

  // 2. Create Products and Variants
  console.log('Creating Products...');
  for (let i = 0; i < productsData.length; i++) {
    const pData = productsData[i];
    const categoryId = createdCategories[pData!.categoryIndex]?.id || '';
    const imagePath = pData!.image;

    const product = await prisma.product.create({
      data: {
        name: pData!.name,
        slug: pData!.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
        description: pData!.description,
        basePrice: pData!.price,
        categoryId: categoryId,
        status: ProductStatus.ACTIVE,
        isFeatured: true,
        seoTitle: `${pData!.name} | BURKA WORLD`,
        seoDesc: `Buy ${pData!.name} from BURKA WORLD Finlay Square, Chittagong. 100% authentic Dubai Cherry fabric with Cash on Delivery all over Bangladesh.`,
        ogImage: imagePath,
        variants: {
          create: [
            {
              sku: `BW-${String(i + 1).padStart(3, '0')}-52`,
              size: '52',
              color: 'As Pictured',
              price: pData!.price,
              stock: 10,
              images: [imagePath],
            },
            {
              sku: `BW-${String(i + 1).padStart(3, '0')}-54`,
              size: '54',
              color: 'As Pictured',
              price: pData!.price,
              stock: 15,
              images: [imagePath],
            },
            {
              sku: `BW-${String(i + 1).padStart(3, '0')}-56`,
              size: '56',
              color: 'As Pictured',
              price: pData!.price,
              stock: 12,
              images: [imagePath],
            },
            {
              sku: `BW-${String(i + 1).padStart(3, '0')}-58`,
              size: '58',
              color: 'As Pictured',
              price: pData!.price,
              stock: 8,
              images: [imagePath],
            },
          ],
        },
      },
    });

    console.log(`Created product: ${product.name}`);
  }

  console.log('Seeding BURKA WORLD finished successfully.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

