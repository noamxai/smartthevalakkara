import React from 'react';
import { Button } from '@/components/ui/button';
import { Award, Users, Clock, Target, CheckCircle, Camera } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Quality First",
      description: "We never compromise on quality. Every project receives our full attention to detail and professional expertise."
    },
    {
      icon: Clock,
      title: "Timely Delivery",
      description: "We respect your time and deadlines. Our efficient workflow ensures projects are completed on schedule."
    },
    {
      icon: Users,
      title: "Client-Focused",
      description: "Your vision is our priority. We work closely with clients to understand and exceed their expectations."
    },
    {
      icon: Award,
      title: "Excellence",
      description: "We strive for excellence in every aspect of our work, from initial consultation to final delivery."
    }
  ];

  const achievements = [
    "5+ Years of Professional Experience",
    "500+ Successful Projects Completed",
    "250+ Satisfied Clients",
    "Award-Winning Photo Editing",
    "State-of-the-Art Equipment",
    "Certified Professional Team"
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About Smart Thevalakkara
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your trusted partner for professional photography, expert editing, and custom printing services. 
            We transform your vision into stunning reality.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Story Section */}
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h3>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Founded with a passion for capturing and creating beautiful moments, Smart Thevalakkara has grown 
                from a small photo studio into a comprehensive creative services provider. Our journey began with 
                a simple mission: to help people preserve their precious memories and bring their creative visions to life.
              </p>
              <p>
                Over the years, we've expanded our services to include professional photo editing, video production, 
                and custom printing solutions. Our team of skilled photographers, editors, and designers work 
                tirelessly to ensure every project meets the highest standards of quality and creativity.
              </p>
              <p>
                Today, we're proud to serve clients across various industries, from individual portrait sessions 
                to large corporate events, always maintaining our commitment to excellence and customer satisfaction.
              </p>
            </div>
          </div>

          {/* Image Placeholder */}
          <div className="bg-gray-200 rounded-2xl aspect-[4/3] flex items-center justify-center">
            <div className="text-gray-400 text-center">
              <Camera className="h-16 w-16 mx-auto mb-4" />
              <p>Studio Photo</p>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Values</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <div key={index} className="text-center">
                  <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="h-8 w-8 text-blue-600" />
                  </div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h4>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Achievements Section */}
        <div className="bg-gray-50 rounded-2xl p-8 mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">Our Achievements</h3>
              <p className="text-gray-600 mb-6">
                We're proud of what we've accomplished and the trust our clients have placed in us. 
                Here are some milestones that define our journey.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {achievements.map((achievement, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{achievement}</span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center p-6 bg-white rounded-xl shadow-sm">
                <div className="text-4xl font-bold text-blue-600 mb-2">500+</div>
                <div className="text-gray-600">Projects</div>
              </div>
              <div className="text-center p-6 bg-white rounded-xl shadow-sm">
                <div className="text-4xl font-bold text-blue-600 mb-2">250+</div>
                <div className="text-gray-600">Clients</div>
              </div>
              <div className="text-center p-6 bg-white rounded-xl shadow-sm">
                <div className="text-4xl font-bold text-blue-600 mb-2">5+</div>
                <div className="text-gray-600">Years</div>
              </div>
              <div className="text-center p-6 bg-white rounded-xl shadow-sm">
                <div className="text-4xl font-bold text-blue-600 mb-2">98%</div>
                <div className="text-gray-600">Satisfaction</div>
              </div>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="text-center mb-16">
          <h3 className="text-3xl font-bold text-gray-900 mb-6">Meet Our Team</h3>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Our talented team of photographers, editors, and designers brings years of experience 
            and creative expertise to every project.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Alex Johnson", role: "Lead Photographer", experience: "8+ years" },
              { name: "Sarah Chen", role: "Senior Editor", experience: "6+ years" },
              { name: "Mike Rodriguez", role: "Print Specialist", experience: "5+ years" }
            ].map((member, index) => (
              <div key={index} className="text-center">
                <div className="bg-gray-200 w-32 h-32 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="h-12 w-12 text-gray-400" />
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-1">{member.name}</h4>
                <p className="text-blue-600 font-medium mb-1">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.experience}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-blue-600 rounded-2xl p-8 text-white">
          <h3 className="text-3xl font-bold mb-4">Ready to Work With Us?</h3>
          <p className="text-xl mb-8 opacity-90">
            Let's discuss your project and bring your creative vision to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100">
              Get Started Today
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

