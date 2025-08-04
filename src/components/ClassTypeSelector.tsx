"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Palette,
  Users,
  Clock,
  DollarSign,
  Gift,
  Wine,
  Calendar,
  Star
} from "lucide-react";

const classTypes = [
  {
    id: "kids-classes",
    type: "Kids Art Classes",
    icon: Palette,
    description: "Weekly creative sessions for children",
    duration: "1-2 hours",
    groupSize: "Max 8 students",
    pricing: "from $25",
    color: "bg-blue-500",
    classes: [
      {
        name: "Creative Canvas Adventures",
        age: "Ages 6-10",
        time: "Saturdays 10:00 AM - 12:00 PM",
        price: 35,
        description: "Explore different painting techniques and unleash creativity on canvas"
      },
      {
        name: "Mixed Media Masters",
        age: "Ages 11-16",
        time: "Saturdays 1:00 PM - 3:00 PM",
        price: 40,
        description: "Learn to combine various art materials for unique creative expressions"
      },
      {
        name: "Little Artists Workshop",
        age: "Ages 4-6",
        time: "Fridays 3:30 PM - 4:30 PM",
        price: 25,
        description: "Introduction to art through fun, age-appropriate activities"
      }
    ]
  },
  {
    id: "birthday-parties",
    type: "Birthday Parties",
    icon: Gift,
    description: "Art-focused birthday celebrations",
    duration: "2-3 hours",
    groupSize: "8-12 kids",
    pricing: "from $280",
    color: "bg-purple-500",
    classes: [
      {
        name: "Canvas Celebration",
        age: "Ages 5-12",
        time: "Flexible scheduling",
        price: 280,
        description: "Canvas painting project with party decorations and take-home artwork"
      },
      {
        name: "Creative Craft Party",
        age: "Ages 6-14",
        time: "Flexible scheduling",
        price: 350,
        description: "Multiple craft projects with party setup and goodie bags"
      },
      {
        name: "Deluxe Art Adventure",
        age: "Ages 7-15",
        time: "Flexible scheduling",
        price: 480,
        description: "Premium party with 2 art projects, professional photos, and themed decorations"
      }
    ]
  },
  {
    id: "sip-paint",
    type: "Sip & Paint Events",
    icon: Wine,
    description: "Relaxing evening art sessions",
    duration: "2.5 hours",
    groupSize: "12-16 adults",
    pricing: "from $45",
    color: "bg-amber-500",
    classes: [
      {
        name: "Sunset Landscape",
        age: "Adults 21+",
        time: "Fridays 7:00 PM - 9:30 PM",
        price: 45,
        description: "Paint a beautiful sunset landscape with guided instruction"
      },
      {
        name: "Abstract Florals",
        age: "Adults 21+",
        time: "Saturdays 6:30 PM - 9:00 PM",
        price: 50,
        description: "Create stunning abstract floral artwork with wine and socializing"
      },
      {
        name: "Wine & Watercolors",
        age: "Adults 21+",
        time: "Sundays 2:00 PM - 4:30 PM",
        price: 55,
        description: "Relaxing watercolor session perfect for beginners"
      }
    ]
  }
];

export default function ClassTypeSelector() {
  const [selectedType, setSelectedType] = useState(classTypes[0]);
  const [selectedClass, setSelectedClass] = useState(classTypes[0].classes[0]);

  return (
    <div className="space-y-6">
      <Card className="sticky top-24">
        <CardContent className="p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Choose Your Experience</h3>

          {/* Class Type Selection */}
          <div className="space-y-3 mb-6">
            {classTypes.map((type) => {
              const IconComponent = type.icon;
              return (
                <button
                  key={type.id}
                  onClick={() => {
                    setSelectedType(type);
                    setSelectedClass(type.classes[0]);
                  }}
                  className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
                    selectedType.id === type.id
                      ? 'border-gray-900 bg-gray-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`p-2 rounded-lg ${type.color} text-white`}>
                      <IconComponent className="h-4 w-4" />
                    </div>
                    <h4 className="font-medium text-gray-900">{type.type}</h4>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{type.description}</p>
                  <div className="flex flex-wrap gap-2 text-xs text-gray-500">
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {type.duration}
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-3 w-3" />
                      {type.groupSize}
                    </div>
                    <div className="flex items-center gap-1">
                      <DollarSign className="h-3 w-3" />
                      {type.pricing}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Specific Class Selection */}
          <div className="border-t pt-6">
            <h4 className="font-medium text-gray-900 mb-4">Available {selectedType.type}</h4>
            <div className="space-y-3">
              {selectedType.classes.map((classItem, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedClass(classItem)}
                  className={`w-full p-3 rounded-lg border text-left transition-all ${
                    selectedClass.name === classItem.name
                      ? 'border-gray-900 bg-gray-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h5 className="font-medium text-gray-900">{classItem.name}</h5>
                    <Badge variant="secondary">${classItem.price}</Badge>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{classItem.description}</p>
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>{classItem.age}</span>
                    <span>{classItem.time}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Selected Class Summary */}
          <div className="border-t pt-6 mt-6">
            <h4 className="font-medium text-gray-900 mb-3">Selected Experience</h4>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Star className="h-4 w-4 text-yellow-500" />
                <span className="font-medium text-gray-900">{selectedClass.name}</span>
              </div>
              <p className="text-sm text-gray-600 mb-3">{selectedClass.description}</p>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">{selectedClass.age}</span>
                <span className="text-lg font-bold text-gray-900">${selectedClass.price}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
