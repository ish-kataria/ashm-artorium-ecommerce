import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ArtworkDetails from "@/components/ArtworkDetails";

// This would normally come from a database
const artworkData = {
  1: {
    id: 1,
    title: "Abstract Texture Study",
    price: 450,
    originalPrice: null,
    images: [
      "https://ext.same-assets.com/445690581/869056892.jpeg",
      "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800",
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800"
    ],
    category: "Abstract",
    size: "16x20 inches",
    medium: "Mixed Media on Canvas",
    year: "2024",
    description: "This captivating abstract piece explores the intricate beauty of natural textures through a contemporary lens. Created using a unique blend of mixed media techniques, the artwork invites viewers to discover new details with each viewing. The interplay of light and shadow creates a dynamic surface that changes throughout the day.",
    details: [
      "Original one-of-a-kind artwork",
      "Signed and dated by the artist",
      "Certificate of authenticity included",
      "Ready to hang with wire backing",
      "Professional protective varnish applied"
    ],
    dimensions: {
      width: 16,
      height: 20,
      depth: 1.5
    },
    weight: "2.5 lbs",
    isNew: false,
    isFeatured: false,
    inStock: true
  },
  2: {
    id: 2,
    title: "Venetian Sunset",
    price: 750,
    originalPrice: null,
    images: [
      "https://ext.same-assets.com/445690581/2001909374.jpeg",
      "https://images.unsplash.com/photo-1578321272176-b7bbc0679853?w=800"
    ],
    category: "Landscape",
    size: "24x30 inches",
    medium: "Acrylic on Canvas",
    year: "2024",
    description: "Inspired by the magical golden hour in Venice, this painting captures the romantic atmosphere of the historic city. The warm palette and flowing brushstrokes evoke the gentle movement of canal waters reflecting the setting sun.",
    details: [
      "Original one-of-a-kind artwork",
      "Signed and dated by the artist",
      "Certificate of authenticity included",
      "Ready to hang with wire backing",
      "Professional protective varnish applied"
    ],
    dimensions: {
      width: 24,
      height: 30,
      depth: 1.5
    },
    weight: "4.2 lbs",
    isNew: false,
    isFeatured: true,
    inStock: true
  }
};

// Generate static params for all artwork IDs
export async function generateStaticParams() {
  const artworkIds = Object.keys(artworkData);

  return artworkIds.map((id) => ({
    id: id,
  }));
}

interface ArtworkPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ArtworkPage({ params }: ArtworkPageProps) {
  const { id } = await params;
  const artwork = artworkData[parseInt(id) as keyof typeof artworkData];

  if (!artwork) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Artwork Not Found</h1>
          <p className="text-gray-600 mb-8">The artwork you're looking for doesn't exist.</p>
          <a href="/shop" className="text-blue-600 hover:text-blue-800">
            ← Back to Shop
          </a>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Navigation />
      <ArtworkDetails artwork={artwork} />
      <Footer />
    </div>
  );
}
