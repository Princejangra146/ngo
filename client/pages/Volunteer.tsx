import { useState } from "react";
import { Navigation, Footer } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { CalendarDays, Clock, MapPin, Users, Heart, CheckCircle, BookOpen, GraduationCap, Lightbulb, Target, HandHeart, Star } from "lucide-react";

export default function Volunteer() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    location: "",
    interests: [] as string[],
    availability: "",
    experience: "",
    motivation: "",
    emergencyContact: "",
    agreeTerms: false,
  });

  const programs = [
    "Teaching & Tutoring",
    "Skill Development Training",
    "Women Empowerment Programs",
    "Community Development",
    "Digital Literacy",
    "Health & Nutrition",
    "Youth Mentoring",
    "Administrative Support"
  ];

  const benefits = [
    {
      icon: Heart,
      title: "Make Real Impact",
      description: "Directly contribute to transforming lives through education",
      color: "from-red-400 to-pink-500"
    },
    {
      icon: Users,
      title: "Build Community",
      description: "Connect with like-minded people passionate about change",
      color: "from-blue-400 to-indigo-500"
    },
    {
      icon: Clock,
      title: "Flexible Schedule",
      description: "Volunteer opportunities that fit your availability",
      color: "from-green-400 to-emerald-500"
    },
    {
      icon: GraduationCap,
      title: "Skill Development",
      description: "Gain new skills while making a difference in communities",
      color: "from-purple-400 to-violet-500"
    }
  ];

  const handleInterestChange = (interest: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      interests: checked 
        ? [...prev.interests, interest]
        : prev.interests.filter(i => i !== interest)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    console.log("Volunteer application submitted:", formData);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-white">
        <Navigation />
        <div className="min-h-[calc(100vh-theme(spacing.16))] flex items-center justify-center bg-gradient-to-br from-orange-50 to-yellow-50 py-20 relative overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-orange-300/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-32 right-20 w-96 h-96 bg-yellow-400/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: "1s"}}></div>
          
          <Card className="max-w-md w-full mx-4 text-center border-0 shadow-2xl animate-fade-in-up">
            <CardContent className="p-8 space-y-6">
              <div className="relative">
                <div className="bg-gradient-to-r from-green-400 to-emerald-500 p-6 rounded-full w-24 h-24 mx-auto flex items-center justify-center animate-bounce">
                  <CheckCircle className="h-12 w-12 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 bg-yellow-400 p-2 rounded-full animate-pulse">
                  <Star className="h-4 w-4 text-white" />
                </div>
              </div>
              <div className="space-y-3">
                <h2 className="text-3xl font-bold text-gray-800">Thank You!</h2>
                <p className="text-gray-600 leading-relaxed">
                  Your volunteer application has been submitted successfully. We're excited to have you join our mission! 
                  Our team will review your application and get back to you within 48 hours.
                </p>
              </div>
              <div className="space-y-4">
                <div className="bg-orange-50 p-4 rounded-lg">
                  <p className="text-orange-800 text-sm">
                    <strong>Next Steps:</strong> Check your email for a welcome packet with more information about our programs.
                  </p>
                </div>
                <Button 
                  onClick={() => setIsSubmitted(false)}
                  className="w-full bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 text-white"
                >
                  Submit Another Application
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
        <Footer />
        
        <style jsx>{`
          @keyframes fade-in-up {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in-up { animation: fade-in-up 0.8s ease-out forwards; }
        `}</style>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-50 via-yellow-50 to-orange-100 py-20 relative overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-orange-300/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-32 right-20 w-96 h-96 bg-yellow-400/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: "1s"}}></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <div className="space-y-6 animate-fade-in-up">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full flex items-center justify-center animate-bounce">
                <HandHeart className="h-6 w-6 text-white" />
              </div>
              <div className="w-20 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full"></div>
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold">
              <span className="bg-gradient-to-r from-orange-600 to-yellow-600 bg-clip-text text-transparent">
                Join Our Mission
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Become a volunteer and help us transform lives through education. Your time, skills, and passion 
              can make a real difference in underserved communities across India.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-6">Why Volunteer With Us?</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <Card 
                key={index} 
                className="text-center p-6 hover:shadow-xl transition-all duration-500 transform hover:-translate-y-4 border-0 bg-white animate-fade-in-up"
                style={{animationDelay: `${index * 0.2}s`}}
              >
                <CardContent className="space-y-4">
                  <div className={`bg-gradient-to-r ${benefit.color} p-4 rounded-2xl w-16 h-16 mx-auto flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <benefit.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-800">{benefit.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-orange-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-6">Volunteer Application</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Fill out the form below to start your volunteer journey with us. We'll match you with opportunities 
              that align with your interests and availability.
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 mx-auto mt-6 rounded-full"></div>
          </div>
          
          <Card className="shadow-2xl border-0 overflow-hidden animate-fade-in-up" style={{animationDelay: "0.3s"}}>
            <CardHeader className="text-center bg-gradient-to-r from-orange-500 to-yellow-500 text-white">
              <CardTitle className="text-2xl font-bold flex items-center justify-center space-x-2">
                <BookOpen className="h-6 w-6" />
                <span>Application Form</span>
              </CardTitle>
              <p className="text-orange-100">Join thousands of volunteers making a difference</p>
            </CardHeader>
            
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Personal Information */}
                <div className="space-y-6">
                  <div className="flex items-center space-x-2 mb-4">
                    <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full flex items-center justify-center text-white font-bold text-sm">1</div>
                    <h3 className="text-lg font-bold text-gray-800">Personal Information</h3>
                    <div className="flex-1 h-px bg-orange-200"></div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="firstName" className="text-gray-700 font-medium">First Name</Label>
                      <Input
                        id="firstName"
                        type="text"
                        placeholder="Enter your first name"
                        value={formData.firstName}
                        onChange={(e) => setFormData(prev => ({ ...prev, firstName: e.target.value }))}
                        required
                        className="transition-all duration-300 focus:ring-2 focus:ring-orange-500 border-gray-200"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="lastName" className="text-gray-700 font-medium">Last Name</Label>
                      <Input
                        id="lastName"
                        type="text"
                        placeholder="Enter your last name"
                        value={formData.lastName}
                        onChange={(e) => setFormData(prev => ({ ...prev, lastName: e.target.value }))}
                        required
                        className="transition-all duration-300 focus:ring-2 focus:ring-orange-500 border-gray-200"
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-gray-700 font-medium">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="your.email@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                        required
                        className="transition-all duration-300 focus:ring-2 focus:ring-orange-500 border-gray-200"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-gray-700 font-medium">Phone Number</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                        required
                        className="transition-all duration-300 focus:ring-2 focus:ring-orange-500 border-gray-200"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="location" className="text-gray-700 font-medium">Location</Label>
                    <Input
                      id="location"
                      type="text"
                      placeholder="City, State"
                      value={formData.location}
                      onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                      required
                      className="transition-all duration-300 focus:ring-2 focus:ring-orange-500 border-gray-200"
                    />
                  </div>
                </div>

                {/* Volunteer Interests */}
                <div className="space-y-6">
                  <div className="flex items-center space-x-2 mb-4">
                    <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full flex items-center justify-center text-white font-bold text-sm">2</div>
                    <h3 className="text-lg font-bold text-gray-800">Areas of Interest</h3>
                    <div className="flex-1 h-px bg-orange-200"></div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {programs.map((program) => (
                      <div key={program} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-orange-50 transition-colors duration-200">
                        <Checkbox
                          id={program}
                          checked={formData.interests.includes(program)}
                          onCheckedChange={(checked) => handleInterestChange(program, checked as boolean)}
                          className="data-[state=checked]:bg-orange-500 data-[state=checked]:border-orange-500"
                        />
                        <Label 
                          htmlFor={program} 
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                        >
                          {program}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Availability */}
                <div className="space-y-6">
                  <div className="flex items-center space-x-2 mb-4">
                    <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full flex items-center justify-center text-white font-bold text-sm">3</div>
                    <h3 className="text-lg font-bold text-gray-800">Availability</h3>
                    <div className="flex-1 h-px bg-orange-200"></div>
                  </div>
                  
                  <RadioGroup 
                    value={formData.availability} 
                    onValueChange={(value) => setFormData(prev => ({ ...prev, availability: value }))}
                    className="grid grid-cols-1 md:grid-cols-2 gap-4"
                  >
                    <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-orange-50 transition-colors duration-200">
                      <RadioGroupItem value="weekdays" id="weekdays" className="text-orange-500" />
                      <Label htmlFor="weekdays" className="cursor-pointer">Weekdays (Monday - Friday)</Label>
                    </div>
                    <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-orange-50 transition-colors duration-200">
                      <RadioGroupItem value="weekends" id="weekends" className="text-orange-500" />
                      <Label htmlFor="weekends" className="cursor-pointer">Weekends (Saturday - Sunday)</Label>
                    </div>
                    <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-orange-50 transition-colors duration-200">
                      <RadioGroupItem value="flexible" id="flexible" className="text-orange-500" />
                      <Label htmlFor="flexible" className="cursor-pointer">Flexible (Any time)</Label>
                    </div>
                    <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-orange-50 transition-colors duration-200">
                      <RadioGroupItem value="evenings" id="evenings" className="text-orange-500" />
                      <Label htmlFor="evenings" className="cursor-pointer">Evenings only</Label>
                    </div>
                  </RadioGroup>
                </div>

                {/* Experience and Motivation */}
                <div className="space-y-6">
                  <div className="flex items-center space-x-2 mb-4">
                    <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full flex items-center justify-center text-white font-bold text-sm">4</div>
                    <h3 className="text-lg font-bold text-gray-800">Background & Motivation</h3>
                    <div className="flex-1 h-px bg-orange-200"></div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="experience" className="text-gray-700 font-medium">Previous Volunteer Experience</Label>
                    <Textarea
                      id="experience"
                      placeholder="Tell us about any previous volunteer work, teaching experience, or relevant skills..."
                      value={formData.experience}
                      onChange={(e) => setFormData(prev => ({ ...prev, experience: e.target.value }))}
                      rows={4}
                      className="transition-all duration-300 focus:ring-2 focus:ring-orange-500 border-gray-200"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="motivation" className="text-gray-700 font-medium">Why do you want to volunteer with us? *</Label>
                    <Textarea
                      id="motivation"
                      placeholder="Share what motivates you to volunteer and how you hope to contribute to our mission..."
                      value={formData.motivation}
                      onChange={(e) => setFormData(prev => ({ ...prev, motivation: e.target.value }))}
                      rows={4}
                      required
                      className="transition-all duration-300 focus:ring-2 focus:ring-orange-500 border-gray-200"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="emergencyContact" className="text-gray-700 font-medium">Emergency Contact</Label>
                    <Input
                      id="emergencyContact"
                      type="text"
                      placeholder="Name and phone number of emergency contact"
                      value={formData.emergencyContact}
                      onChange={(e) => setFormData(prev => ({ ...prev, emergencyContact: e.target.value }))}
                      required
                      className="transition-all duration-300 focus:ring-2 focus:ring-orange-500 border-gray-200"
                    />
                  </div>
                </div>

                {/* Terms and Submit */}
                <div className="space-y-6 pt-6 border-t border-orange-100">
                  <div className="flex items-start space-x-3 p-4 bg-orange-50 rounded-lg">
                    <Checkbox
                      id="terms"
                      checked={formData.agreeTerms}
                      onCheckedChange={(checked) => setFormData(prev => ({ ...prev, agreeTerms: checked as boolean }))}
                      required
                      className="data-[state=checked]:bg-orange-500 data-[state=checked]:border-orange-500 mt-1"
                    />
                    <Label htmlFor="terms" className="text-sm leading-relaxed">
                      I agree to the <span className="text-orange-600 font-semibold">terms and conditions</span> and 
                      volunteer policies. I understand that background verification may be required for certain volunteer positions.
                    </Label>
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 text-white py-4 text-lg font-semibold transform hover:scale-105 transition-all duration-300 shadow-lg"
                    disabled={!formData.agreeTerms}
                  >
                    Submit Application
                    <HandHeart className="ml-2 h-5 w-5" />
                  </Button>
                  
                  <p className="text-center text-sm text-gray-600">
                    By submitting this form, you'll receive updates about volunteer opportunities and our impact.
                  </p>
                </div>
              </form>
            </CardContent>
          </Card>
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
        
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
