import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Award,
  GraduationCap,
  Users,
  Calendar,
  Star,
  Trophy,
  BookOpen,
  Heart
} from "lucide-react";

const achievements = [
  {
    year: "2024",
    title: "Minnesota Artist of the Year Nominee",
    description: "Recognized for contributions to local art education"
  },
  {
    year: "2023",
    title: "Community Art Excellence Award",
    description: "Medina Chamber of Commerce"
  },
  {
    year: "2022",
    title: "Featured Artist",
    description: "Twin Cities Art Gallery Summer Exhibition"
  },
  {
    year: "2021",
    title: "Art Education Innovation Award",
    description: "Minnesota Arts Council"
  }
];

const education = [
  {
    degree: "Master of Fine Arts",
    institution: "Minneapolis College of Art and Design",
    year: "2012",
    specialization: "Mixed Media & Contemporary Techniques"
  },
  {
    degree: "Bachelor of Fine Arts",
    institution: "University of Minnesota",
    year: "2010",
    specialization: "Studio Arts with Teaching Certification"
  },
  {
    degree: "Art Therapy Certification",
    institution: "Institute for Expressive Arts",
    year: "2014",
    specialization: "Therapeutic Art Practices"
  }
];

const statistics = [
  {
    icon: Users,
    number: "500+",
    label: "Students Taught",
    description: "Across all age groups and skill levels"
  },
  {
    icon: Calendar,
    number: "8+",
    label: "Years Teaching",
    description: "Professional art instruction experience"
  },
  {
    icon: Star,
    number: "150+",
    label: "Artworks Created",
    description: "Original pieces in private collections"
  },
  {
    icon: Heart,
    number: "95%",
    label: "Student Satisfaction",
    description: "Based on class feedback surveys"
  }
];

export default function Credentials() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Experience & Qualifications
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Years of dedicated study, teaching, and creating have shaped my expertise in both
            artistic technique and educational methodology.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {statistics.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <Card key={index} className="text-center p-6 border-0 shadow-lg">
                <CardContent className="pt-6">
                  <IconComponent className="h-8 w-8 text-blue-600 mx-auto mb-3" />
                  <div className="text-2xl font-bold text-gray-900 mb-1">{stat.number}</div>
                  <div className="font-medium text-gray-900 mb-1">{stat.label}</div>
                  <div className="text-sm text-gray-600">{stat.description}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Education & Achievements Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Education */}
          <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-8 flex items-center gap-3">
              <GraduationCap className="h-6 w-6 text-blue-600" />
              Education & Training
            </h3>

            <div className="space-y-6">
              {education.map((edu, index) => (
                <Card key={index} className="border-0 shadow-md">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <h4 className="font-semibold text-gray-900">{edu.degree}</h4>
                      <Badge variant="secondary">{edu.year}</Badge>
                    </div>
                    <p className="text-blue-600 font-medium mb-2">{edu.institution}</p>
                    <p className="text-gray-600 text-sm">{edu.specialization}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Certifications */}
            <div className="mt-8">
              <h4 className="font-medium text-gray-900 mb-4 flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-green-600" />
                Professional Certifications
              </h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full"></span>
                  Licensed Art Educator - Minnesota Department of Education
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full"></span>
                  CPR/First Aid Certified - American Red Cross
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full"></span>
                  Child Protection Training - Safe Studio Practices
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full"></span>
                  Continuing Education - 40+ hours annually
                </div>
              </div>
            </div>
          </div>

          {/* Achievements & Recognition */}
          <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-8 flex items-center gap-3">
              <Trophy className="h-6 w-6 text-yellow-600" />
              Awards & Recognition
            </h3>

            <div className="space-y-6">
              {achievements.map((achievement, index) => (
                <Card key={index} className="border-0 shadow-md">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <Award className="h-6 w-6 text-yellow-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-gray-900">{achievement.title}</h4>
                          <Badge variant="outline">{achievement.year}</Badge>
                        </div>
                        <p className="text-gray-600 text-sm">{achievement.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Professional Memberships */}
            <div className="mt-8">
              <h4 className="font-medium text-gray-900 mb-4 flex items-center gap-2">
                <Users className="h-5 w-5 text-purple-600" />
                Professional Memberships
              </h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="w-1.5 h-1.5 bg-purple-400 rounded-full"></span>
                  Minnesota Art Education Association (MAEA)
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="w-1.5 h-1.5 bg-purple-400 rounded-full"></span>
                  National Art Education Association (NAEA)
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="w-1.5 h-1.5 bg-purple-400 rounded-full"></span>
                  Twin Cities Artists Collective
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="w-1.5 h-1.5 bg-purple-400 rounded-full"></span>
                  Medina Business & Arts Council
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div className="mt-20">
          <h3 className="text-2xl font-semibold text-gray-900 mb-8 text-center">
            What Students & Parents Say
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <blockquote className="text-gray-600 italic mb-4">
                  "Ashm has an incredible gift for making art accessible to everyone. My daughter
                  went from being afraid to paint to creating beautiful pieces she's proud of."
                </blockquote>
                <cite className="text-sm font-medium text-gray-900">— Sarah M., Parent</cite>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <blockquote className="text-gray-600 italic mb-4">
                  "The sip & paint class was exactly what I needed! Ashm created such a
                  welcoming environment where I felt comfortable trying something completely new."
                </blockquote>
                <cite className="text-sm font-medium text-gray-900">— Jennifer L., Adult Student</cite>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <blockquote className="text-gray-600 italic mb-4">
                  "Professional, patient, and incredibly talented. Ashm helped me develop
                  techniques I never thought I could master. Highly recommend!"
                </blockquote>
                <cite className="text-sm font-medium text-gray-900">— Michael R., Art Student</cite>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
