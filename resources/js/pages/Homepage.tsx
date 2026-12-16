
import Jumbotron from "@/components/layouts/jumbotron";
import Main from "@/components/layouts/main";
import CustomerReview from "@/components/layouts/review";
import AppTemplate from "@/components/templates/app-template";
import { Link, router } from "@inertiajs/react";
import { useState, type FormEvent } from "react";

export interface Item {
  id: number;
  name: string;
  description: string | null;
  price: number;
  unit: string;
  stock: number;
  image_url: string;
  discount: number;
  is_available: boolean;
  category?: {
    id: number;
    name: string;
    slug: string;
  };
}

interface Category {
  id: number;
  name: string;
  slug: string;
}

interface BestSeller {
  id: number;
  name: string;
  slug: string | null;
  price: number;
  discount: number;
  image_url: string | null;
  unit: string;
  category: string | null;
  score: number;
  sold: number;
  rating: number;
  reviews: number;
}

interface HomepageProps {
  items: Item[];
  categories: Category[];
  bestSellers?: BestSeller[];
}

const Homepage = ({ items, categories, bestSellers = [] }: HomepageProps) => {
  const [keyword, setKeyword] = useState("");

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.get("/menu", { search: keyword.trim() });
  }

  return (
    <AppTemplate className="bg-[#FFFCF3]">
      <Jumbotron />

      {/* Pencarian Produk */}
      <form onSubmit={handleSearch} className="mx-16 mt-4">
        <div className="flex overflow-hidden rounded-full border border-[#E8C75A] bg-white shadow-sm">
          <input
            type="search"
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
            placeholder="Cari nama kue atau produk..."
            className="min-w-0 flex-1 bg-white p-3 text-black placeholder:text-gray-400 outline-none"
          />
          <button
            type="submit"
            className="bg-[#EAB308] px-6 font-semibold text-[#292524] transition hover:bg-[#CA8A04]"
          >
            Search
          </button>
        </div>
      </form>

      {/* Navigasi Kategori */}
      <nav aria-label="Filter kategori produk" className="mt-5">
        <ul className="flex flex-wrap justify-center gap-3 border-y border-[#F3E5B5] bg-[#FFF5D6] p-4">
          <li>
            <Link
              href="/menu"
              className="inline-block rounded-lg bg-[#EAB308] px-5 py-3 text-sm font-semibold text-[#292524] shadow-sm transition hover:bg-[#CA8A04]"
            >
              Semua Produk
            </Link>
          </li>

          {categories.map((category) => (
            <li key={category.id}>
              <Link
                href={`/menu/${category.slug}`}
                className="inline-block rounded-lg border border-[#F0D98A] bg-white px-5 py-3 text-sm font-semibold text-gray-800 shadow-sm transition hover:bg-[#FFF0BD]"
              >
                {category.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Promo Produk */}
      <div id="hero-section" className="mx-16">
        <div
          id="nav"
          className="mt-10 flex items-center justify-between text-black"
        >
          <h1 className="text-xl font-bold md:text-3xl">
            Up to -40% 🎊 exclusive deals
          </h1>
        </div>

        <div className="mt-6 flex gap-2.5 overflow-auto">
          <div className="relative h-60 w-full rounded-2xl bg-[url('/img/dadar-gulung.png')] bg-cover bg-center">
            <h1 className="pt-44 pl-10 text-[#FACC15]">Kue Basah</h1>
            <p className="pl-10 text-2xl font-bold text-white">
              Dadar Gulung
            </p>
            <div className="absolute top-0 right-4 flex h-14 w-20 items-center justify-center rounded-b-2xl bg-[#EAB308] font-bold text-[#292524]">
              -40%
            </div>
          </div>

          <div className="relative h-60 w-full rounded-2xl bg-[url('/img/cucur.png')] bg-cover bg-center">
            <h1 className="pt-44 pl-10 text-[#FACC15]">Kue Basah</h1>
            <p className="pl-10 text-2xl font-bold text-white">
              Kue Cucur
            </p>
            <div className="absolute top-0 right-4 flex h-14 w-20 items-center justify-center rounded-b-2xl bg-[#EAB308] font-bold text-[#292524]">
              -40%
            </div>
          </div>

          <div className="relative h-60 w-full rounded-2xl bg-[url('/img/koci-koci.png')] bg-cover bg-center">
            <h1 className="pt-44 pl-10 text-[#FACC15]">Kue Basah</h1>
            <p className="pl-10 text-2xl font-bold text-white">
              Koci-koci
            </p>
            <div className="absolute top-0 right-4 flex h-14 w-20 items-center justify-center rounded-b-2xl bg-[#EAB308] font-bold text-[#292524]">
              -40%
            </div>
          </div>
        </div>
      </div>

      {/* Produk Terlaris */}
      {bestSellers.length > 0 && (
        <section className="mx-16 mt-12">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold text-[#A16207]">
                Produk Terlaris
              </h2>
              <p className="text-sm text-gray-500">
                Skor gabungan: 50% penjualan, 30% rating, 20% jumlah ulasan.
              </p>
            </div>
            <Link
              href="/menu"
              className="text-sm font-semibold text-[#CA8A04] underline"
            >
              Lihat semua
            </Link>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {bestSellers.map((product, index) => (
              <Link
                key={product.id}
                href={`/menu?search=${encodeURIComponent(product.name)}`}
                className="relative overflow-hidden rounded-2xl border border-[#F3E5B5] bg-white p-3 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <span className="absolute top-2 left-2 z-10 rounded-full bg-[#EAB308] px-2 py-0.5 text-xs font-bold text-[#292524]">
                  #{index + 1}
                </span>
                <img
                  src={product.image_url ?? "/placeholder.png"}
                  alt={product.name}
                  className="h-28 w-full rounded-xl object-cover"
                />
                <h3 className="mt-2 line-clamp-2 text-sm font-semibold text-gray-800">
                  {product.name}
                </h3>
                <p className="text-sm font-bold text-[#CA8A04]">
                  Rp {product.price.toLocaleString("id-ID")}
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  skor {product.score} · {product.sold} terjual
                  {product.reviews > 0 ? ` · bintang ${product.rating}` : ""}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Menu dari database */}
      <Main items={items} />

      {/* Ulasan Pelanggan */}
      <CustomerReview />

      {/* Contact Us */}
      <section
        id="contact-us"
        className="mt-16 border-t border-[#F0D98A] bg-[#FFF5D6] px-6 py-14 md:px-16"
      >
        <div className="mx-auto max-w-5xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-[#CA8A04]">
            Kami Siap Membantu
          </span>

          <h2 className="mt-2 text-3xl font-bold text-[#292524] md:text-4xl">
            Contact Us
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Punya pertanyaan mengenai produk, pemesanan, atau layanan RB Store?
            Jangan ragu untuk menghubungi tim kami. Kami siap membantu
            memberikan informasi yang kamu butuhkan.
          </p>

          <div className="mt-8 rounded-2xl border border-[#F0D98A] bg-white p-6 shadow-sm">
            <div className="text-4xl">💬</div>
            <h3 className="mt-3 text-xl font-bold text-[#292524]">
              Butuh Bantuan?
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Silakan hubungi admin RB Store melalui kanal komunikasi resmi
              toko untuk mendapatkan bantuan dan informasi lebih lanjut.
            </p>
            <Link
              href="/menu"
              className="mt-5 inline-block rounded-full bg-[#EAB308] px-7 py-3 font-semibold text-[#292524] transition hover:bg-[#CA8A04]"
            >
              Lihat Menu Kami
            </Link>
          </div>

          <p className="mt-8 text-xs text-gray-500">
            © {new Date().getFullYear()} RB Store. All Rights Reserved.
          </p>
        </div>
      </section>
    </AppTemplate>
  );
};

export default Homepage;
