// Home page with hero section and institute information
import { GraduationCap, Users, Building2, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import campusHero from '@/assets/campus-hero.jpg';
import studentsLearning from '@/assets/students-learning.jpg';

export default function Home() {
  const stats = [
    { icon: GraduationCap, label: 'Students Enrolled', value: '1000+' },
    { icon: Users, label: 'Faculty Members', value: '50+' },
    { icon: Building2, label: 'Departments', value: '4' },
    { icon: Award, label: 'Years of Excellence', value: '25+' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${campusHero})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-secondary/80" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-6">
            Government Polytechnic Sundernagar
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 max-w-3xl mx-auto">
            Empowering Future Engineers with Quality Technical Education
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/admissions">
              <Button size="lg" variant="default">
                Admissions Open
              </Button>
            </Link>
            <Link to="/announcements">
              <Button size="lg" variant="secondary">
                Latest Announcements
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card key={index}>
                <CardContent className="p-6 text-center">
                  <stat.icon className="w-12 h-12 mx-auto mb-4 text-primary" />
                  <div className="text-3xl font-bold mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">About Our Institute</h2>
              <p className="text-muted-foreground mb-4">
                Government Polytechnic Sundernagar is a premier technical education institution located in the scenic Mandi district of Himachal Pradesh. Established with a vision to provide quality technical education, we have been serving the region for over 25 years.
              </p>
              <p className="text-muted-foreground mb-4">
                Our institute offers diploma programs in Civil Engineering, Mechanical Engineering, Electrical Engineering, and Computer Science Engineering. We are committed to developing skilled professionals who can contribute to the technological advancement of our nation.
              </p>
              <p className="text-muted-foreground mb-6">
                With state-of-the-art laboratories, experienced faculty, and excellent placement opportunities, we ensure that our students receive comprehensive education that prepares them for successful careers in their respective fields.
              </p>
              <Link to="/departments">
                <Button>Explore Departments</Button>
              </Link>
            </div>
            <div>
              <img 
                src={studentsLearning} 
                alt="Students Learning" 
                className="w-full h-auto shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-6">
                <GraduationCap className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-3">Quality Education</h3>
                <p className="text-muted-foreground">
                  Comprehensive curriculum designed by industry experts to ensure students gain practical and theoretical knowledge.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <Users className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-3">Experienced Faculty</h3>
                <p className="text-muted-foreground">
                  Learn from highly qualified and experienced faculty members dedicated to student success.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <Building2 className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-3">Modern Infrastructure</h3>
                <p className="text-muted-foreground">
                  State-of-the-art laboratories, workshops, and facilities equipped with latest technology.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
