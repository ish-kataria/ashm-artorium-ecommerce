"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Heart, Eye, Grid, List } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/contexts/CartContext";

const artworks = [
  {
    id: 1,
    title: "Abstract Texture Study",
    price: 450,
    originalPrice: null,
    image: "https://ext.same-assets.com/445690581/869056892.jpeg",
    category: "Abstract",
    size: "16x20 inches",
    medium: "Mixed Media on Canvas",
    isNew: false,
    isFeatured: false
  },
  {
    id: 2,
    title: "Venetian Sunset",
    price: 750,
    originalPrice: null,
    image: "https://ext.same-assets.com/445690581/2001909374.jpeg",
    category: "Landscape",
    size: "24x30 inches",
    medium: "Acrylic on Canvas",
    isNew: false,
    isFeatured: true
  },
  {
    id: 3,
    title: "Cosmic Geode",
    price: 650,
    originalPrice: null,
    image: "https://ext.same-assets.com/445690581/761167515.jpeg",
    category: "Abstract",
    size: "20x24 inches",
    medium: "Mixed Media with Resin",
    isNew: true,
    isFeatured: false
  },
  {
    id: 4,
    title: "Ocean Dreams",
    price: 550,
    originalPrice: 650,
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=500",
    category: "Abstract",
    size: "18x24 inches",
    medium: "Acrylic on Canvas",
    isNew: false,
    isFeatured: false
  },
  {
    id: 5,
    title: "Mountain Mist",
    price: 850,
    originalPrice: null,
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500",
    category: "Landscape",
    size: "30x36 inches",
    medium: "Oil on Canvas",
    isNew: false,
    isFeatured: true
  },
  {
    id: 6,
    title: "Urban Reflections",
    price: 700,
    originalPrice: null,
    image: "https://images.unsplash.com/photo-1578321272176-b7bbc0679853?w=500",
    category: "Mixed Media",
    size: "24x24 inches",
    medium: "Mixed Media on Wood",
    isNew: true,
    isFeatured: false
  },
  {
    id: 7,
    title: "Golden Hour Dreams",
    price: 950,
    originalPrice: null,
    image: "https://images.unsplash.com/photo-1536431311719-398b6704d4cc?w=500",
    category: "Landscape",
    size: "36x48 inches",
    medium: "Oil on Canvas",
    isNew: false,
    isFeatured: true
  },
  {
    id: 8,
    title: "Ethereal Waves",
    price: 425,
    originalPrice: 525,
    image: "https://images.unsplash.com/photo-1549490349-8643362247b5?w=500",
    category: "Abstract",
    size: "16x20 inches",
    medium: "Acrylic on Canvas",
    isNew: false,
    isFeatured: false
  },
  {
    id: 9,
    title: "Forest Whispers",
    price: 675,
    originalPrice: null,
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=500",
    category: "Landscape",
    size: "24x30 inches",
    medium: "Mixed Media on Canvas",
    isNew: true,
    isFeatured: false
  }
];

export default function ProductGrid() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('featured');
  const { dispatch } = useCart();

  const sortedArtworks = [...artworks].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'newest':
        return b.id - a.id;
      case 'featured':
      default:
        return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    }
  });

  const addToCart = (artwork: typeof artworks[0]) => {
    dispatch({
      type: 'ADD_ITEM',
      payload: {
        id: artwork.id,
        title: artwork.title,
        price: artwork.price,
        image: artwork.image,
        category: artwork.category,
        size: artwork.size,
        medium: artwork.medium
      }
    });
  };

  return (
    <div>
      {/* Header with Sort and View Options */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">
            {artworks.length} Artworks Available
          </h2>
          <p className="text-gray-600 text-sm mt-1">
            Handcrafted original pieces by Ashm Verma
          </p>
        </div>

        <div className="flex items-center gap-4">
          {/* Sort Dropdown */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
          >
            <option value="featured">Featured</option>
            <option value="newest">Newest</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>

          {/* View Mode Toggle */}
          <div className="flex border border-gray-300 rounded-md overflow-hidden">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 ${viewMode === 'grid' ? 'bg-gray-900 text-white' : 'bg-white text-gray-600'}`}
            >
              <Grid className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 ${viewMode === 'list' ? 'bg-gray-900 text-white' : 'bg-white text-gray-600'}`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className={`grid gap-6 ${
        viewMode === 'grid'
          ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3'
          : 'grid-cols-1'
      }`}>
        {sortedArtworks.map((artwork) => (
          <Card key={artwork.id} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg overflow-hidden">
            <CardContent className="p-0">
              {/* Image Container */}
              <div className="relative overflow-hidden">
                <Link href={`/artwork/${artwork.id}`}>
                  <img
                    src={artwork.image}
                    alt={artwork.title}
                    className={`w-full object-cover group-hover:scale-105 transition-transform duration-300 ${
                      viewMode === 'grid' ? 'h-64' : 'h-48 sm:h-64'
                    }`}
                  />
                </Link>

                {/* Overlay Actions */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <div className="flex space-x-2">
                    <Button size="sm" variant="secondary" className="bg-white/90 hover:bg-white" asChild>
                      <Link href={`/artwork/${artwork.id}`}>
                        <Eye className="h-4 w-4" />
                      </Link>
                    </Button>
                    <Button size="sm" variant="secondary" className="bg-white/90 hover:bg-white">
                      <Heart className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-2">
                  {artwork.isNew && (
                    <Badge className="bg-green-500 text-white">New</Badge>
                  )}
                  {artwork.isFeatured && (
                    <Badge className="bg-purple-500 text-white">Featured</Badge>
                  )}
                  {artwork.originalPrice && (
                    <Badge className="bg-red-500 text-white">Sale</Badge>
                  )}
                </div>

                <Badge className="absolute top-3 right-3 bg-white/90 text-gray-900">
                  {artwork.category}
                </Badge>
              </div>

              {/* Content */}
              <div className={`p-6 ${viewMode === 'list' ? 'sm:flex sm:items-center sm:justify-between' : ''}`}>
                <div className={viewMode === 'list' ? 'flex-1' : ''}>
                  <Link href={`/artwork/${artwork.id}`}>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2 hover:text-gray-700 transition-colors">
                      {artwork.title}
                    </h3>
                  </Link>
                  <p className="text-sm text-gray-600 mb-1">{artwork.medium}</p>
                  <p className="text-sm text-gray-600 mb-4">{artwork.size}</p>
                </div>

                <div className={`flex items-center justify-between ${
                  viewMode === 'list' ? 'sm:flex-col sm:items-end sm:ml-6' : ''
                }`}>
                  <div className={viewMode === 'list' ? 'sm:mb-3' : ''}>
                    {artwork.originalPrice ? (
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-bold text-gray-900">
                          ${artwork.price}
                        </span>
                        <span className="text-lg text-gray-500 line-through">
                          ${artwork.originalPrice}
                        </span>
                      </div>
                    ) : (
                      <span className="text-2xl font-bold text-gray-900">
                        ${artwork.price}
                      </span>
                    )}
                  </div>
                  <Button
                    className="bg-gray-900 hover:bg-gray-800"
                    onClick={() => addToCart(artwork)}
                  >
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Add to Cart
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Load More Button */}
      <div className="text-center mt-12">
        <Button variant="outline" size="lg" className="border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white">
          Load More Artwork
        </Button>
      </div>
    </div>
  );
}
