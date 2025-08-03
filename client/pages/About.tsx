import { Navigation, Footer } from "@/components/Navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Heart, Users, Globe, Award, Target, Lightbulb, Shield, Handshake, BookOpen, GraduationCap, Star, CheckCircle } from "lucide-react";

export default function About() {
  const timeline = [
    {
      year: "2018",
      title: "Foundation Established",
      description: "Basti Ki Pathshala Foundation was founded with a vision to transform education in underserved communities.",
      icon: BookOpen
    },
    {
      year: "2019", 
      title: "First Learning Center",
      description: "Opened our first learning center, reaching 100 children in slum areas with quality education.",
      icon: GraduationCap
    },
    {
      year: "2020",
      title: "Community Expansion", 
      description: "Expanded to 10 communities across different states, adapting programs during the pandemic.",
      icon: Globe
    },
    {
      year: "2021",
      title: "Digital Learning Initiative",
      description: "Introduced technology-based learning solutions and digital literacy programs.",
      icon: Target
    },
    {
      year: "2022",
      title: "Skill Development Programs",
      description: "Launched vocational training and skill development initiatives for youth and adults.",
      icon: Lightbulb
    },
    {
      year: "2023",
      title: "Women Empowerment Focus",
      description: "Dedicated programs for women's education, entrepreneurship, and leadership development.",
      icon: Heart
    },
    {
      year: "2024",
      title: "10,000 Lives Milestone",
      description: "Reached our milestone of positively impacting over 10,000 lives through education.",
      icon: Award
    }
  ];

  const team = [
    {
      name: "Rajesh Kumar",
      role: "Program Director",
      bio: "Former teacher and community activist specializing in grassroots education initiatives.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      expertise: "Program Management"
    },
    {
      name: "Sunita Devi",
      role: "Community Outreach Manager", 
      bio: "Social worker with deep connections in underserved communities and expertise in community mobilization.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      expertise: "Community Relations"
    },
    {
      name: "Amit Patel",
      role: "Operations Manager",
      bio: "Operations specialist focused on scaling educational programs and maintaining quality standards.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      expertise: "Operations & Quality"
    }
  ];

  const values = [
    {
      icon: Heart,
      title: "Compassion",
      description: "We approach every child and community with empathy, understanding their unique challenges and needs.",
      color: "from-red-400 to-pink-500"
    },
    {
      icon: Shield,
      title: "Integrity", 
      description: "We operate with complete transparency, ensuring every resource is used effectively for maximum impact.",
      color: "from-blue-400 to-indigo-500"
    },
    {
      icon: Handshake,
      title: "Collaboration",
      description: "We believe in working together with communities, building local capacity and sustainable solutions.",
      color: "from-green-400 to-emerald-500"
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "We embrace creative teaching methods and modern technology to enhance learning experiences.",
      color: "from-yellow-400 to-orange-500"
    }
  ];

  const achievements = [
    { number: "10,000+", label: "Students Educated", icon: BookOpen },
    { number: "25", label: "Communities Served", icon: Globe },
    { number: "500+", label: "Active Volunteers", icon: Users },
    { number: "50+", label: "Partner Organizations", icon: Handshake },
    { number: "15", label: "Programs Running", icon: Target },
    { number: "98%", label: "Student Retention", icon: Award }
  ];

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-50 via-yellow-50 to-orange-100 py-20 relative overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-orange-300/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-32 right-20 w-96 h-96 bg-yellow-400/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: "1s"}}></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center space-y-6 animate-fade-in-up">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full flex items-center justify-center">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <div className="w-20 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full"></div>
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold">
              <span className="bg-gradient-to-r from-orange-600 to-yellow-600 bg-clip-text text-transparent">
                About Basti Ki Pathshala Foundation
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              We are a dedicated organization committed to transforming lives through education in India's most 
              underserved communities. Our mission is to break the cycle of poverty through quality education 
              and comprehensive community development.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in-up">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-800">Our Mission</h2>
              <div className="w-20 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full"></div>
              <p className="text-lg text-gray-600 leading-relaxed">
                To provide quality education, skill development, and empowerment opportunities to children 
                and families in underserved communities, enabling them to break free from the cycle of poverty 
                and build sustainable, prosperous futures.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                We believe that education is the most powerful tool for transformation. Through our comprehensive 
                programs, we work to ensure that every child, regardless of their background, has access to 
                quality education and the opportunity to reach their full potential.
              </p>
              <div className="flex flex-wrap gap-3">
                <Badge className="bg-orange-100 text-orange-800 px-4 py-2 text-sm">
                  Est. 2018
                </Badge>
                <Badge className="bg-yellow-100 text-yellow-800 px-4 py-2 text-sm">
                  501(c)(3) Nonprofit
                </Badge>
                <Badge className="bg-green-100 text-green-800 px-4 py-2 text-sm">
                  ISO Certified
                </Badge>
              </div>
            </div>
            
            <div className="relative animate-fade-in-right">
              <div className="relative group">
                <div className="aspect-square rounded-3xl bg-gradient-to-br from-orange-100 to-yellow-100 p-8 transform group-hover:scale-105 transition-all duration-500 shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=500&h=500&fit=crop" 
                    alt="Children studying"
                    className="w-full h-full object-cover rounded-2xl"
                  />
                </div>
                <div className="absolute -top-6 -right-6 bg-gradient-to-r from-green-400 to-emerald-500 text-white p-4 rounded-2xl animate-bounce shadow-lg">
                  <Award className="h-8 w-8" />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-lg">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-6 w-6 text-green-500" />
                    <span className="font-semibold text-gray-800">6+ Years Impact</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-6">Our Core Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These principles guide our work and define how we approach every project and partnership.
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 mx-auto mt-6 rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card 
                key={index} 
                className="text-center p-6 hover:shadow-xl transition-all duration-500 transform hover:-translate-y-4 border-0 bg-white animate-fade-in-up"
                style={{animationDelay: `${index * 0.2}s`}}
              >
                <CardContent className="space-y-4">
                  <div className={`bg-gradient-to-r ${value.color} p-4 rounded-2xl w-16 h-16 mx-auto flex items-center justify-center shadow-lg`}>
                    <value.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">{value.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-6">Our Journey</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From humble beginnings to transforming thousands of lives - see how we've grown and evolved.
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 mx-auto mt-6 rounded-full"></div>
          </div>
          
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-gradient-to-b from-orange-400 to-yellow-500"></div>
            
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div 
                  key={index} 
                  className={`relative flex items-center animate-fade-in-up ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}
                  style={{animationDelay: `${index * 0.2}s`}}
                >
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-12 h-12 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full border-4 border-white shadow-lg flex items-center justify-center">
                    <item.icon className="h-5 w-5 text-white" />
                  </div>
                  
                  <Card className={`w-full max-w-md hover:shadow-xl transition-all duration-500 ${index % 2 === 0 ? 'mr-auto pr-8' : 'ml-auto pl-8'} border border-orange-100`}>
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-3 mb-3">
                        <Badge className="bg-gradient-to-r from-orange-500 to-yellow-500 text-white px-3 py-1">
                          {item.year}
                        </Badge>
                        <h3 className="text-lg font-bold text-gray-800">{item.title}</h3>
                      </div>
                      <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-6">Leadership Team</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Meet the passionate individuals who lead our mission and drive our impact in communities.
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 mx-auto mt-6 rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card 
                key={index} 
                className="text-center hover:shadow-xl transition-all duration-500 transform hover:-translate-y-4 border-0 bg-white animate-fade-in-up"
                style={{animationDelay: `${index * 0.2}s`}}
              >
                <CardContent className="p-6 space-y-4">
                  <div className="relative">
                    <img 
                      src={member.image} 
                      alt={member.name}
                      className="w-24 h-24 rounded-full mx-auto object-cover border-4 border-orange-200"
                    />
                    <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-orange-500 to-yellow-500 text-white p-1 rounded-full">
                      <Star className="h-4 w-4" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-gray-800">{member.name}</h3>
                    <p className="text-orange-600 font-semibold text-sm">{member.role}</p>
                    <Badge className="bg-orange-100 text-orange-800 text-xs">
                      {member.expertise}
                    </Badge>
                    <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Numbers */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-6">Our Impact by Numbers</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These numbers represent real lives changed and communities empowered through our collective efforts.
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 mx-auto mt-6 rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {achievements.map((stat, index) => (
              <div 
                key={index} 
                className="text-center group hover:scale-110 transition-all duration-500 animate-fade-in-up"
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <div className="bg-gradient-to-br from-orange-100 to-yellow-100 p-4 rounded-2xl w-16 h-16 mx-auto mb-4 flex items-center justify-center group-hover:from-orange-200 group-hover:to-yellow-200 transition-all duration-500 shadow-lg group-hover:shadow-xl">
                  <stat.icon className="h-8 w-8 text-orange-600" />
                </div>
                <div className="text-2xl lg:text-3xl font-bold text-gray-800 mb-2 group-hover:text-orange-600 transition-colors duration-300">{stat.number}</div>
                <div className="text-gray-600 font-medium text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-yellow-600 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-48 h-48 bg-white/10 rounded-full blur-2xl animate-pulse" style={{animationDelay: "1s"}}></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <div className="animate-fade-in-up">
            <h2 className="text-3xl lg:text-5xl font-bold mb-6">
              Join Our Mission
            </h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
              Be part of the change you want to see. Together, we can transform more lives through education 
              and create a brighter future for all.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                asChild
                size="lg" 
                className="bg-white text-orange-600 hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-lg font-semibold"
              >
                <a href="/volunteer">
                  Become a Volunteer
                </a>
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-white border-2 text-white hover:bg-white hover:text-orange-600 transition-all duration-300 font-semibold"
              >
                Partner with Us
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
