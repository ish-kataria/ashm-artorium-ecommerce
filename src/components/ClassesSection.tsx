import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Calendar, Clock, Users, Palette } from "lucide-react";

const classImages = [
  "https://ext.same-assets.com/445690581/385611733.jpeg",
  "https://ext.same-assets.com/445690581/2095320856.jpeg",
  "https://ext.same-assets.com/445690581/213612860.jpeg",
  "https://ext.same-assets.com/445690581/309427705.jpeg",
  "https://ext.same-assets.com/445690581/3517334407.jpeg"
];

const classDetails = [
  {
    title: "Creative Canvas Adventures",
    age: "Ages 6-10",
    time: "Saturdays 10:00 AM - 12:00 PM",
    price: "$35 per session",
    description: "Explore different painting techniques and unleash creativity on canvas"
  },
  {
    title: "Mixed Media Masters",
    age: "Ages 11-16",
    time: "Saturdays 1:00 PM - 3:00 PM",
    price: "$40 per session",
    description: "Learn to combine various art materials for unique creative expressions"
  },
  {
    title: "Little Artists Workshop",
    age: "Ages 4-6",
    time: "Fridays 3:30 PM - 4:30 PM",
    price: "$25 per session",
    description: "Introduction to art through fun, age-appropriate activities and exploration"
  }
];

export default function ClassesSection() {
  return (
    <section className="py-20 bg-gray-50 relative overflow-hidden">
      {/* Background texture */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-5"
        style={{
          backgroundImage: `url('https://ext.same-assets.com/445690581/1707968856.jpeg')`
        }}
      />

      <div className="relative z-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Weekly Art Classes for Kids
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Nurture your child's creativity in our inspiring studio environment. Our classes are designed
            to encourage artistic exploration, build confidence, and develop technical skills through fun,
            hands-on activities.
          </p>
        </div>

        {/* Class Photos Gallery */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-16">
          {classImages.map((image, index) => (
            <div key={index} className="group relative overflow-hidden rounded-lg shadow-lg">
              <img
                src={image}
                alt={`Art class activity ${index + 1}`}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>

        {/* Class Options */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {classDetails.map((classInfo, index) => (
            <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <Palette className="h-8 w-8 text-gray-700" />
                  <Badge variant="secondary">{classInfo.age}</Badge>
                </div>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {classInfo.title}
                </h3>

                <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                  {classInfo.description}
                </p>

                <div className="space-y-2 mb-6">
                  <div className="flex items-center text-sm text-gray-600">
                    <Clock className="h-4 w-4 mr-2" />
                    {classInfo.time}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Users className="h-4 w-4 mr-2" />
                    Max 8 students per class
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-gray-900">
                    {classInfo.price}
                  </span>
                  <Button asChild className="bg-gray-900 hover:bg-gray-800">
                    <Link href="/classes">
                      <Calendar className="h-4 w-4 mr-2" />
                      Book Now
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Info */}
        <div className="bg-white rounded-lg p-8 shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                What's Included in Every Class
              </h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-gray-400 rounded-full mr-3"></span>
                  All art supplies and materials
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-gray-400 rounded-full mr-3"></span>
                  Individual instruction and guidance
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-gray-400 rounded-full mr-3"></span>
                  Take-home artwork
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-gray-400 rounded-full mr-3"></span>
                  Apron provided
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-gray-400 rounded-full mr-3"></span>
                  Clean-up assistance
                </li>
              </ul>
            </div>
            <div className="text-center">
              <Button asChild size="lg" className="bg-gray-900 hover:bg-gray-800">
                <Link href="/classes">View Full Schedule & Register</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
