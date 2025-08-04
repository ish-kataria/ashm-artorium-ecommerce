import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Gift, Users, Clock, Sparkles, Camera, Cake } from "lucide-react";

const partyImages = [
  "https://ext.same-assets.com/445690581/171196731.jpeg",
  "https://ext.same-assets.com/445690581/161189084.jpeg",
  "https://ext.same-assets.com/445690581/872023934.jpeg",
  "https://ext.same-assets.com/445690581/3996472052.jpeg",
  "https://ext.same-assets.com/445690581/1869182630.jpeg"
];

const partyPackages = [
  {
    name: "Canvas Celebration",
    duration: "2 hours",
    guests: "Up to 8 kids",
    price: "$280",
    includes: ["Canvas painting project", "All supplies", "Party decorations", "Take-home artwork", "Clean-up service"]
  },
  {
    name: "Creative Craft Party",
    duration: "2.5 hours",
    guests: "Up to 10 kids",
    price: "$350",
    includes: ["Multiple craft projects", "All materials", "Party setup", "Goodie bags", "Photo opportunities", "Cleanup included"]
  },
  {
    name: "Deluxe Art Adventure",
    duration: "3 hours",
    guests: "Up to 12 kids",
    price: "$480",
    includes: ["2 art projects", "Premium supplies", "Themed decorations", "Party favors", "Professional photos", "Cake table setup"]
  }
];

export default function BirthdayParties() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
      {/* Background texture */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-5"
        style={{
          backgroundImage: `url('https://ext.same-assets.com/445690581/3578203662.jpeg')`
        }}
      />

      <div className="relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Birthday Parties
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Create unforgettable memories with a birthday party that sparks creativity! Our art-focused
            celebrations combine fun activities, personalized attention, and beautiful keepsakes that
            guests will treasure long after the party ends.
          </p>
        </div>

        {/* Party Photos Gallery */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-16">
          {partyImages.map((image, index) => (
            <div key={index} className="group relative overflow-hidden rounded-lg shadow-lg">
              <img
                src={image}
                alt={`Birthday party activity ${index + 1}`}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-purple-600/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>

        {/* Party Packages */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {partyPackages.map((pkg, index) => (
            <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <Sparkles className="h-8 w-8 text-purple-600" />
                  {index === 2 && <Badge className="bg-purple-100 text-purple-800">Most Popular</Badge>}
                </div>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {pkg.name}
                </h3>

                <div className="space-y-2 mb-6">
                  <div className="flex items-center text-sm text-gray-600">
                    <Clock className="h-4 w-4 mr-2" />
                    {pkg.duration}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Users className="h-4 w-4 mr-2" />
                    {pkg.guests}
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="font-medium text-gray-900 mb-2">Includes:</h4>
                  <ul className="space-y-1">
                    {pkg.includes.map((item, idx) => (
                      <li key={idx} className="text-sm text-gray-600 flex items-start">
                        <span className="w-1.5 h-1.5 bg-purple-400 rounded-full mr-2 mt-2 flex-shrink-0"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-gray-900">
                    {pkg.price}
                  </span>
                  <Button className="bg-purple-600 hover:bg-purple-700">
                    <Gift className="h-4 w-4 mr-2" />
                    Book Party
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Features */}
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-8 shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center">
                <Cake className="h-6 w-6 mr-2 text-purple-600" />
                Why Choose Our Art Parties?
              </h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start">
                  <Camera className="h-5 w-5 mr-3 mt-0.5 text-purple-600 flex-shrink-0" />
                  Professional party hosting and guidance
                </li>
                <li className="flex items-start">
                  <Users className="h-5 w-5 mr-3 mt-0.5 text-purple-600 flex-shrink-0" />
                  Age-appropriate activities for all skill levels
                </li>
                <li className="flex items-start">
                  <Sparkles className="h-5 w-5 mr-3 mt-0.5 text-purple-600 flex-shrink-0" />
                  Customizable themes and projects
                </li>
                <li className="flex items-start">
                  <Gift className="h-5 w-5 mr-3 mt-0.5 text-purple-600 flex-shrink-0" />
                  Stress-free experience for parents
                </li>
              </ul>
            </div>
            <div className="text-center space-y-4">
              <p className="text-gray-600 text-sm">
                Book 2 weeks in advance for best availability
              </p>
              <Button asChild size="lg" className="bg-purple-600 hover:bg-purple-700">
                <Link href="/contact">Request Custom Quote</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
