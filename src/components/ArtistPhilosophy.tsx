import { Card, CardContent } from "@/components/ui/card";
import {
  Heart,
  Eye,
  Hand,
  Brain,
  Sparkles,
  Users2,
  Quote
} from "lucide-react";

export default function ArtistPhilosophy() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            My Artistic Philosophy
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Art is not just about creating beautiful objects—it's about discovering who we are,
            expressing our unique voice, and connecting with others through shared human experiences.
          </p>
        </div>

        {/* Main Philosophy Statement */}
        <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-8 mb-16 relative">
          <Quote className="h-8 w-8 text-purple-600 mb-4" />
          <blockquote className="text-xl md:text-2xl font-medium text-gray-900 leading-relaxed mb-4">
            "Every person has an artist within them waiting to be discovered. My role is not to teach
            people how to copy what I do, but to help them find their own creative voice and trust
            in their unique way of seeing the world."
          </blockquote>
          <cite className="text-gray-600">— Ashm Verma</cite>
        </div>

        {/* Core Principles */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardContent className="p-6 text-center">
              <Heart className="h-12 w-12 text-red-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Passion-Driven Creation</h3>
              <p className="text-gray-600 leading-relaxed">
                Art should come from the heart. When we create with genuine passion and emotion,
                our work resonates with others on a deeper level, creating authentic connections.
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardContent className="p-6 text-center">
              <Eye className="h-12 w-12 text-blue-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Mindful Observation</h3>
              <p className="text-gray-600 leading-relaxed">
                Great art begins with really seeing—not just looking, but observing the subtleties
                of light, color, texture, and emotion that surround us every day.
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardContent className="p-6 text-center">
              <Hand className="h-12 w-12 text-green-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Learning Through Doing</h3>
              <p className="text-gray-600 leading-relaxed">
                The best way to understand art is to create it. Hands-on experience teaches us
                more than any textbook ever could about color, composition, and technique.
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardContent className="p-6 text-center">
              <Brain className="h-12 w-12 text-purple-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Creative Problem Solving</h3>
              <p className="text-gray-600 leading-relaxed">
                Every artwork presents unique challenges. Learning to approach these problems
                creatively builds confidence and develops critical thinking skills.
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardContent className="p-6 text-center">
              <Sparkles className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Embracing Experimentation</h3>
              <p className="text-gray-600 leading-relaxed">
                Some of the most beautiful discoveries happen when we're willing to try new
                techniques, make mistakes, and learn from unexpected outcomes.
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardContent className="p-6 text-center">
              <Users2 className="h-12 w-12 text-indigo-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Community & Support</h3>
              <p className="text-gray-600 leading-relaxed">
                Art is more meaningful when shared. Creating in community provides encouragement,
                inspiration, and the joy of celebrating each other's growth.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Teaching Approach */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">
              My Teaching Approach
            </h3>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-blue-600 font-semibold text-sm">1</span>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-1">Meet You Where You Are</h4>
                  <p className="text-gray-600 text-sm">
                    Whether you're a complete beginner or have some experience, I adapt my teaching
                    to your current skill level and help you build from there.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-purple-600 font-semibold text-sm">2</span>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-1">Encourage Individual Style</h4>
                  <p className="text-gray-600 text-sm">
                    Rather than expecting everyone to create the same thing, I celebrate the unique
                    way each person interprets and expresses their creativity.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-green-600 font-semibold text-sm">3</span>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-1">Focus on Process Over Product</h4>
                  <p className="text-gray-600 text-sm">
                    While we celebrate finished pieces, the real learning happens in the journey
                    of creation—the decisions, discoveries, and growth along the way.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-orange-600 font-semibold text-sm">4</span>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-1">Create a Safe Space</h4>
                  <p className="text-gray-600 text-sm">
                    Art requires vulnerability. I foster an environment where everyone feels
                    comfortable experimenting, making mistakes, and growing without judgment.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://ext.same-assets.com/445690581/3517334407.jpeg"
              alt="Ashm working with students"
              className="w-full h-96 object-cover rounded-lg shadow-lg"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-lg"></div>
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <p className="text-sm font-medium">
                "Watching someone discover their creative potential is one of life's greatest joys."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
