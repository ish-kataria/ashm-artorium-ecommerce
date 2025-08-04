import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  MapPin,
  Clock,
  Phone,
  Mail,
  Calendar,
  Car,
  Navigation,
  Info
} from "lucide-react";

export default function StudioInfo() {
  return (
    <div className="space-y-6">
      {/* Location & Hours */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Studio Location & Hours
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Address */}
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Address</h4>
            <p className="text-gray-600">
              825 Meander Ct<br />
              Medina, MN 55446<br />
              United States
            </p>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Studio Hours</h4>
            <div className="space-y-1 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Tuesday - Friday</span>
                <span>10:00 AM - 6:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Saturday</span>
                <span>9:00 AM - 5:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday</span>
                <span>12:00 PM - 5:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Monday</span>
                <span className="text-red-600">Closed</span>
              </div>
            </div>
          </div>

          {/* Directions */}
          <div>
            <Button variant="outline" size="sm" className="w-full">
              <Navigation className="h-4 w-4 mr-2" />
              Get Directions
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Contact Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Phone className="h-5 w-5" />
            Contact Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-green-600" />
              <div>
                <p className="font-medium text-gray-900">Phone</p>
                <a href="tel:+17636077480" className="text-sm text-gray-600 hover:text-gray-900">
                  (763) 607-7480
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-blue-600" />
              <div>
                <p className="font-medium text-gray-900">Email</p>
                <a href="mailto:ashmverma@gmail.com" className="text-sm text-gray-600 hover:text-gray-900">
                  ashmverma@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Calendar className="h-4 w-4 text-purple-600" />
              <div>
                <p className="font-medium text-gray-900">Response Time</p>
                <p className="text-sm text-gray-600">
                  Within 24 hours
                </p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t">
            <h4 className="font-medium text-gray-900 mb-2">Best Times to Call</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Tuesday - Friday: 10 AM - 5 PM</li>
              <li>• Saturday: 9 AM - 4 PM</li>
              <li>• Sunday: 12 PM - 4 PM</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* Visit Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Info className="h-5 w-5" />
            Visiting the Studio
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Before You Visit</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Please call or email to schedule an appointment</li>
              <li>• Walk-ins welcome during studio hours (subject to availability)</li>
              <li>• Free parking available on-site</li>
              <li>• Studio is wheelchair accessible</li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-gray-900 mb-2">What to Expect</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• View current artwork and works in progress</li>
              <li>• Discuss class options and scheduling</li>
              <li>• Learn about commission opportunities</li>
              <li>• Meet Ashm and ask questions</li>
            </ul>
          </div>

          <div className="flex items-center gap-2 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <Car className="h-4 w-4 text-blue-600" />
            <p className="text-sm text-blue-800">
              <strong>Parking:</strong> Free parking available in the studio lot
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Emergency Contact */}
      <Card className="bg-orange-50 border-orange-200">
        <CardContent className="p-4">
          <h4 className="font-medium text-orange-900 mb-2">Class Day Emergency Contact</h4>
          <p className="text-sm text-orange-800 mb-2">
            If you're running late or need to reach me during a scheduled class:
          </p>
          <div className="flex items-center gap-2">
            <Phone className="h-4 w-4 text-orange-600" />
            <a href="tel:+17636077480" className="text-sm font-medium text-orange-900">
              (763) 607-7480
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
