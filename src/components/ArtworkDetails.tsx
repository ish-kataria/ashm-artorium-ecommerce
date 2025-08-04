"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  ShoppingCart,
  Heart,
  Share2,
  Truck,
  Shield,
  RotateCcw,
  Ruler,
  Palette,
  Calendar,
  Package,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import Link from "next/link";
import { useCart } from "@/contexts/CartContext";

interface ArtworkDetailsProps {
  artwork: {
    id: number;
    title: string;
    price: number;
    originalPrice: number | null;
    images: string[];
    category: string;
    size: string;
    medium: string;
    year: string;
    description: string;
    details: string[];
    dimensions: {
      width: number;
      height: number;
      depth: number;
    };
    weight: string;
    isNew: boolean;
    isFeatured: boolean;
    inStock: boolean;
  };
}

export default function ArtworkDetails({ artwork }: ArtworkDetailsProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const { dispatch } = useCart();

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % artwork.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + artwork.images.length) % artwork.images.length);
  };

  const addToCart = () => {
    for (let i = 0; i < quantity; i++) {
      dispatch({
        type: 'ADD_ITEM',
        payload: {
          id: artwork.id,
          title: artwork.title,
          price: artwork.price,
          image: artwork.images[0],
          category: artwork.category,
          size: artwork.size,
          medium: artwork.medium
        }
      });
    }
    // Reset quantity after adding to cart
    setQuantity(1);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <nav className="mb-8">
        <div className="flex items-center space-x-2 text-sm text-gray-500">
          <Link href="/" className="hover:text-gray-700">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-gray-700">Shop</Link>
          <span>/</span>
          <span className="text-gray-900">{artwork.title}</span>
        </div>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Image Gallery */}
        <div className="space-y-4">
          {/* Main Image */}
          <div className="relative aspect-square overflow-hidden rounded-lg bg-gray-100">
            <img
              src={artwork.images[currentImageIndex]}
              alt={artwork.title}
              className="w-full h-full object-cover"
            />

            {/* Navigation Arrows */}
            {artwork.images.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg transition-all"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg transition-all"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            {/* Image Counter */}
            {artwork.images.length > 1 && (
              <div className="absolute bottom-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
                {currentImageIndex + 1} / {artwork.images.length}
              </div>
            )}
          </div>

          {/* Thumbnail Images */}
          {artwork.images.length > 1 && (
            <div className="grid grid-cols-4 gap-2">
              {artwork.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`aspect-square overflow-hidden rounded-lg border-2 transition-all ${
                    currentImageIndex === index ? 'border-gray-900' : 'border-gray-200 hover:border-gray-400'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${artwork.title} view ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Information */}
        <div className="space-y-6">
          {/* Header */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Badge className="bg-gray-100 text-gray-800">{artwork.category}</Badge>
              {artwork.isNew && <Badge className="bg-green-500">New</Badge>}
              {artwork.isFeatured && <Badge className="bg-purple-500">Featured</Badge>}
            </div>

            <h1 className="text-3xl font-bold text-gray-900 mb-2">{artwork.title}</h1>

            <div className="flex items-center gap-4 mb-4">
              {artwork.originalPrice ? (
                <div className="flex items-center gap-2">
                  <span className="text-3xl font-bold text-gray-900">${artwork.price}</span>
                  <span className="text-xl text-gray-500 line-through">${artwork.originalPrice}</span>
                  <Badge className="bg-red-500">
                    Save ${artwork.originalPrice - artwork.price}
                  </Badge>
                </div>
              ) : (
                <span className="text-3xl font-bold text-gray-900">${artwork.price}</span>
              )}
            </div>

            <p className="text-gray-600 leading-relaxed">{artwork.description}</p>
          </div>

          {/* Key Details */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-2">
              <Ruler className="h-4 w-4 text-gray-400" />
              <span className="text-sm text-gray-600">{artwork.size}</span>
            </div>
            <div className="flex items-center gap-2">
              <Palette className="h-4 w-4 text-gray-400" />
              <span className="text-sm text-gray-600">{artwork.medium}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-gray-400" />
              <span className="text-sm text-gray-600">{artwork.year}</span>
            </div>
            <div className="flex items-center gap-2">
              <Package className="h-4 w-4 text-gray-400" />
              <span className="text-sm text-gray-600">{artwork.weight}</span>
            </div>
          </div>

          <Separator />

          {/* Purchase Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center border border-gray-300 rounded-md">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 hover:bg-gray-100"
                  disabled={quantity <= 1}
                >
                  -
                </button>
                <span className="px-4 py-2 border-l border-r border-gray-300">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-2 hover:bg-gray-100"
                >
                  +
                </button>
              </div>
              <span className="text-sm text-gray-600">
                {artwork.inStock ? 'In Stock' : 'Currently Unavailable'}
              </span>
            </div>

            <div className="flex gap-3">
              <Button
                className="flex-1 bg-gray-900 hover:bg-gray-800"
                size="lg"
                disabled={!artwork.inStock}
                onClick={addToCart}
              >
                <ShoppingCart className="h-5 w-5 mr-2" />
                Add to Cart
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => setIsLiked(!isLiked)}
                className={isLiked ? 'text-red-500 border-red-500' : ''}
              >
                <Heart className={`h-5 w-5 ${isLiked ? 'fill-current' : ''}`} />
              </Button>
              <Button variant="outline" size="lg">
                <Share2 className="h-5 w-5" />
              </Button>
            </div>
          </div>

          <Separator />

          {/* Shipping & Policies */}
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <Truck className="h-4 w-4 text-green-600" />
              <span>Free shipping on orders over $500</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Shield className="h-4 w-4 text-blue-600" />
              <span>Certificate of authenticity included</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <RotateCcw className="h-4 w-4 text-purple-600" />
              <span>30-day return policy</span>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Details */}
      <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Artwork Details */}
        <Card>
          <CardContent className="p-6">
            <h3 className="text-xl font-semibold mb-4">Artwork Details</h3>
            <ul className="space-y-2">
              {artwork.details.map((detail, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 flex-shrink-0"></span>
                  {detail}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Specifications */}
        <Card>
          <CardContent className="p-6">
            <h3 className="text-xl font-semibold mb-4">Specifications</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Dimensions</span>
                <span>{artwork.dimensions.width}" × {artwork.dimensions.height}" × {artwork.dimensions.depth}"</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Weight</span>
                <span>{artwork.weight}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Medium</span>
                <span>{artwork.medium}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Year Created</span>
                <span>{artwork.year}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Category</span>
                <span>{artwork.category}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Contact for Commission */}
      <div className="mt-12 bg-gradient-to-r from-gray-50 to-white rounded-lg p-8 text-center">
        <h3 className="text-2xl font-semibold text-gray-900 mb-4">
          Love this style? Commission a Custom Piece
        </h3>
        <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
          Interested in a similar artwork with your own specifications? Ashm accepts commission
          work for custom pieces that reflect your unique vision and space.
        </p>
        <Button asChild variant="outline" className="border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white">
          <Link href="/contact">Discuss Commission</Link>
        </Button>
      </div>
    </div>
  );
}
