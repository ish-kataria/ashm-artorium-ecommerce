import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Palette,
  Heart,
  Users,
  Award,
  Lightbulb,
  Globe
} from "lucide-react";

export default function ArtistStory() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            My Artistic Journey
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From childhood fascination with colors to becoming a professional artist and educator,
            my path has been shaped by curiosity, creativity, and a deep desire to share the joy of art with others.
          </p>
        </div>

        {/* Story Timeline */}
        <div className="space-y-12">
          {/* Early Years */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <Badge className="mb-4 bg-purple-100 text-purple-800">The Beginning</Badge>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                A Childhood Filled with Color
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                My love for art began in childhood, where I spent countless hours experimenting with
                colors, textures, and materials. What started as finger painting on kitchen paper
                evolved into a lifelong passion for creative expression. I was always drawn to the
                way art could tell stories without words and evoke emotions through visual elements.
              </p>
              <div className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-red-500" />
                <span className="text-sm text-gray-500">First art piece created at age 6</span>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=600"
                alt="Art supplies and creative workspace"
                className="w-full h-80 object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>

          {/* Education & Development */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="order-2 lg:order-1">
              <img
                src="https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600"
                alt="Abstract art creation process"
                className="w-full h-80 object-cover rounded-lg shadow-lg"
              />
            </div>
            <div className="order-1 lg:order-2">
              <Badge className="mb-4 bg-blue-100 text-blue-800">Education & Growth</Badge>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                Formal Training & Artistic Development
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                I pursued formal art education, studying various techniques from classical realism
                to contemporary abstract expression. During this time, I discovered my particular
                affinity for mixed media work, where I could combine traditional painting with
                unconventional materials to create unique textures and depth.
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-yellow-500" />
                  <span className="text-sm text-gray-500">Bachelor of Fine Arts, 2010</span>
                </div>
                <div className="flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-orange-500" />
                  <span className="text-sm text-gray-500">Specialized in Mixed Media Techniques</span>
                </div>
              </div>
            </div>
          </div>

          {/* Professional Career */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <Badge className="mb-4 bg-green-100 text-green-800">Professional Journey</Badge>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                From Artist to Educator
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                After establishing myself as a professional artist, I realized that sharing my passion
                was just as fulfilling as creating art myself. I began teaching art classes, first to
                adults, then to children, and discovered the incredible joy of watching others discover
                their creative potential. This led to opening Ashm ARTorium, where I could combine my
                love for creating with my passion for teaching.
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-blue-500" />
                  <span className="text-sm text-gray-500">Over 500 students taught</span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="h-5 w-5 text-green-500" />
                  <span className="text-sm text-gray-500">Artwork in private collections nationwide</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://ext.same-assets.com/445690581/385611733.jpeg"
                alt="Ashm teaching art class"
                className="w-full h-80 object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>

        {/* Values & Mission */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              What Drives My Art
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              My work and teaching are guided by core values that shape every piece I create and every class I teach.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="text-center p-6 border-0 shadow-lg">
              <CardContent className="pt-6">
                <Palette className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                <h4 className="text-lg font-semibold text-gray-900 mb-2">Authentic Expression</h4>
                <p className="text-gray-600 text-sm">
                  Every piece should reflect genuine emotion and personal story,
                  creating connections between the artist and viewer.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 border-0 shadow-lg">
              <CardContent className="pt-6">
                <Users className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h4 className="text-lg font-semibold text-gray-900 mb-2">Community & Growth</h4>
                <p className="text-gray-600 text-sm">
                  Art has the power to bring people together and help individuals
                  discover new aspects of themselves through creativity.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 border-0 shadow-lg">
              <CardContent className="pt-6">
                <Heart className="h-12 w-12 text-red-600 mx-auto mb-4" />
                <h4 className="text-lg font-semibold text-gray-900 mb-2">Joy & Inspiration</h4>
                <p className="text-gray-600 text-sm">
                  Art should bring joy to both creator and observer, inspiring
                  new perspectives and celebrating the beauty in everyday life.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
