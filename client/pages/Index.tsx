import { Link } from "react-router-dom";
import { Navigation, Footer } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Users, Globe, TrendingUp, ArrowRight, HandHeart, Target, Eye, BookOpen, GraduationCap, Award, Star, CheckCircle, Play } from "lucide-react";

export default function Index() {
  const impactStats = [
    { number: "10,000+", label: "Students Educated", icon: BookOpen, delay: "0s" },
    { number: "500+", label: "Active Volunteers", icon: Users, delay: "0.2s" },
    { number: "25", label: "Communities Reached", icon: Globe, delay: "0.4s" },
    { number: "95%", label: "Success Rate", icon: TrendingUp, delay: "0.6s" },
  ];

  const programs = [
    {
      title: "Primary Education",
      description: "Providing foundational learning opportunities to children in underserved communities with qualified teachers and modern teaching methods.",
      impact: "2,500 children educated",
      color: "from-blue-500 to-indigo-600",
      icon: BookOpen,
      image: "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=400&h=250&fit=crop"
    },
    {
      title: "Skill Development", 
      description: "Empowering youth and adults with vocational training and skill development programs to enhance their livelihood opportunities.",
      impact: "800 people trained",
      color: "from-green-500 to-emerald-600",
      icon: Target,
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=250&fit=crop"
    },
    {
      title: "Women Empowerment",
      description: "Supporting women through education, training, and entrepreneurship programs to achieve economic independence and social empowerment.",
      impact: "1,200 women empowered",
      color: "from-purple-500 to-pink-600",
      icon: Heart,
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=250&fit=crop"
    },
  ];

  const testimonials = [
    {
      name: "Rajesh Kumar", 
      role: "Community Leader",
      content: "The foundation's work in our community has been transformational. Children who had no hope now dream of bright futures.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face"
    },
    {
      name: "Sunita Devi",
      role: "Parent",
      content: "My daughter is the first in our family to attend school. The foundation made education accessible and affordable for us.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face"
    }
  ];

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Navigation />
      
      {/* Hero Section with Enhanced Animation */}
      <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-orange-50 via-yellow-50 to-orange-100">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-orange-300/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-32 right-20 w-96 h-96 bg-yellow-400/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: "1s"}}></div>
          <div className="absolute top-1/2 left-1/4 w-48 h-48 bg-orange-200/30 rounded-full blur-2xl animate-pulse" style={{animationDelay: "2s"}}></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 min-h-screen flex items-center">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
            <div className="space-y-8 animate-fade-in-up">
              <div className="space-y-6">
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full flex items-center justify-center animate-bounce">
                    <BookOpen className="h-6 w-6 text-white" />
                  </div>
                  <div className="w-20 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full"></div>
                </div>
                <h1 className="text-4xl lg:text-6xl font-bold leading-tight text-gray-800">
                  <span className="bg-gradient-to-r from-orange-600 to-yellow-600 bg-clip-text text-transparent">
                    Basti Ki Pathshala
                  </span>
                  <br />
                  <span className="text-gray-700">Foundation</span>
                </h1>
                <p className="text-xl text-gray-600 max-w-xl leading-relaxed">
                  Transforming lives through education in underserved communities. Join our mission to break the barriers 
                  of poverty and create opportunities for every child to learn, grow, and succeed.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-6">
                <Button 
                  asChild
                  size="lg" 
                  className="bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 text-white transform hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl font-bold text-lg px-8 py-4 rounded-xl group"
                >
                  <Link to="/volunteer" className="flex items-center justify-center min-w-[180px]">
                    <span>Get Involved</span>
                    <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </Link>
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="border-2 border-orange-500 text-orange-600 hover:bg-orange-50 transition-all duration-300 font-bold text-lg px-8 py-4 rounded-xl shadow-xl hover:shadow-2xl transform hover:scale-105 group min-w-[180px]"
                >
                  <Play className="mr-3 h-5 w-5" />
                  <span>Watch Our Story</span>
                </Button>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-4 pt-8">
                <div className="text-center animate-fade-in-up" style={{animationDelay: "0.5s"}}>
                  <div className="text-2xl font-bold text-orange-600">6+</div>
                  <div className="text-sm text-gray-600">Years of Impact</div>
                </div>
                <div className="text-center animate-fade-in-up" style={{animationDelay: "0.7s"}}>
                  <div className="text-2xl font-bold text-orange-600">50+</div>
                  <div className="text-sm text-gray-600">Programs Running</div>
                </div>
              </div>
            </div>
            
            <div className="relative animate-fade-in-right">
              <div className="relative group">
                <div className="aspect-square rounded-3xl bg-gradient-to-br from-orange-100 to-yellow-100 p-8 transform group-hover:scale-105 transition-all duration-500 shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=500&h=500&fit=crop" 
                    alt="Children in classroom"
                    className="w-full h-full object-cover rounded-2xl"
                  />
                </div>
                <div className="absolute -top-6 -right-6 bg-gradient-to-r from-green-400 to-emerald-500 text-white p-4 rounded-2xl animate-bounce shadow-lg">
                  <Star className="h-8 w-8" />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-lg animate-pulse">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-6 w-6 text-green-500" />
                    <span className="font-semibold text-gray-800">10K+ Lives Changed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stats with Scroll Animation */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-50/50 to-yellow-50/50"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-6">Our Impact in Numbers</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {impactStats.map((stat, index) => (
              <div 
                key={index} 
                className="text-center group hover:scale-110 transition-all duration-500 animate-fade-in-up"
                style={{animationDelay: stat.delay}}
              >
                <div className="bg-gradient-to-br from-orange-100 to-yellow-100 p-6 rounded-2xl w-20 h-20 mx-auto mb-6 flex items-center justify-center group-hover:from-orange-200 group-hover:to-yellow-200 transition-all duration-500 shadow-lg group-hover:shadow-xl">
                  <stat.icon className="h-10 w-10 text-orange-600" />
                </div>
                <div className="text-3xl lg:text-4xl font-bold text-gray-800 mb-2 group-hover:text-orange-600 transition-colors duration-300">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Section with Enhanced Cards */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-6">Our Programs</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Comprehensive programs designed to address education, skill development, and empowerment needs of communities.
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 mx-auto mt-6 rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <Card 
                key={index} 
                className="group overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 border-0 bg-white animate-fade-in-up"
                style={{animationDelay: `${index * 0.2}s`}}
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={program.image} 
                    alt={program.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-r ${program.color} opacity-20 group-hover:opacity-30 transition-opacity duration-300`}></div>
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur p-2 rounded-full">
                    <program.icon className="h-5 w-5 text-gray-700" />
                  </div>
                  <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-sm font-semibold text-gray-700">
                    {program.impact}
                  </div>
                </div>
                <CardContent className="p-6 space-y-4">
                  <h3 className="text-xl font-bold text-gray-800 group-hover:text-orange-600 transition-colors duration-300">
                    {program.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {program.description}
                  </p>
                  <Button 
                    variant="outline" 
                    className="w-full border-2 border-orange-500 text-orange-600 hover:bg-orange-50 transition-all duration-300 group-hover:border-orange-600 font-semibold py-3 rounded-lg shadow-md hover:shadow-lg transform hover:scale-105"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-6">Stories of Change</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real stories from the lives we've touched and the communities we've transformed.
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 mx-auto mt-6 rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card 
                key={index} 
                className="p-6 hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 border border-orange-100 animate-fade-in-up"
                style={{animationDelay: `${index * 0.2}s`}}
              >
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-4 mb-4">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-semibold text-gray-800">{testimonial.name}</h4>
                      <p className="text-sm text-orange-600">{testimonial.role}</p>
                    </div>
                  </div>
                  <p className="text-gray-600 italic leading-relaxed">"{testimonial.content}"</p>
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section with Animation */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-yellow-600 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-48 h-48 bg-white/10 rounded-full blur-2xl animate-pulse" style={{animationDelay: "1s"}}></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <div className="animate-fade-in-up">
            <h2 className="text-3xl lg:text-5xl font-bold mb-6">
              Ready to Make a Difference?
            </h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
              Join thousands of volunteers and donors who are already creating positive change in communities worldwide. 
              Every contribution counts, every action matters.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button 
                asChild
                size="lg" 
                className="bg-white text-orange-600 hover:bg-gray-50 transform hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl font-bold text-lg px-8 py-4 rounded-xl group border-2 border-white"
              >
                <Link to="/volunteer" className="flex items-center justify-center min-w-[200px]">
                  <span>Become a Volunteer</span>
                  <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-2 border-white text-white hover:bg-white hover:text-orange-600 transition-all duration-300 font-bold text-lg px-8 py-4 rounded-xl shadow-xl hover:shadow-2xl transform hover:scale-105 min-w-[200px]"
              >
                <span>Donate Today</span>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fade-in-right {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }
        
        .animate-fade-in-right {
          animation: fade-in-right 0.8s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
