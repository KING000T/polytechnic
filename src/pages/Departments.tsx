// Departments page with HOD information and contact details
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Mail, Phone } from 'lucide-react';

export default function Departments() {
  const departments = [
    {
      name: 'Civil Engineering',
      hod: 'Dr. Rajesh Kumar',
      email: 'rajesh.kumar@polysundernagar.edu.in',
      phone: '+91 9876543210',
      description: 'The Civil Engineering department focuses on design, construction, and maintenance of infrastructure including buildings, roads, bridges, and water supply systems.',
      facilities: ['Surveying Lab', 'Concrete Testing Lab', 'Soil Mechanics Lab', 'CAD Lab']
    },
    {
      name: 'Mechanical Engineering',
      hod: 'Er. Priya Sharma',
      email: 'priya.sharma@polysundernagar.edu.in',
      phone: '+91 9876543211',
      description: 'The Mechanical Engineering department provides comprehensive training in design, manufacturing, and maintenance of mechanical systems and machinery.',
      facilities: ['Workshop', 'Thermodynamics Lab', 'Fluid Mechanics Lab', 'Manufacturing Lab']
    },
    {
      name: 'Electrical Engineering',
      hod: 'Dr. Anil Verma',
      email: 'anil.verma@polysundernagar.edu.in',
      phone: '+91 9876543212',
      description: 'The Electrical Engineering department specializes in power systems, electrical machines, control systems, and renewable energy technologies.',
      facilities: ['Electrical Machines Lab', 'Power Systems Lab', 'Control Systems Lab', 'Electronics Lab']
    },
    {
      name: 'Computer Science Engineering',
      hod: 'Dr. Bodh (HOD)',
      email: 'bodh@polysundernagar.edu.in',
      phone: '+91 9876543213',
      description: 'The Computer Science Engineering department offers cutting-edge education in programming, software development, networking, and emerging technologies.',
      facilities: ['Computer Lab', 'Networking Lab', 'Software Development Lab', 'AI & ML Lab']
    },
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Our Departments</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore our four specialized departments, each led by experienced faculty and equipped with modern facilities
          </p>
        </div>

        {/* Departments Grid */}
        <div className="grid gap-8">
          {departments.map((dept, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle className="text-2xl">{dept.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-muted-foreground mb-6">
                      {dept.description}
                    </p>
                    
                    <div className="space-y-3">
                      <div>
                        <div className="font-semibold text-sm mb-2">Head of Department</div>
                        <div className="text-foreground">{dept.hod}</div>
                      </div>
                      
                      <div className="flex items-center gap-2 text-sm">
                        <Mail className="w-4 h-4 text-muted-foreground" />
                        <a 
                          href={`mailto:${dept.email}`}
                          className="text-primary hover:underline"
                        >
                          {dept.email}
                        </a>
                      </div>
                      
                      <div className="flex items-center gap-2 text-sm">
                        <Phone className="w-4 h-4 text-muted-foreground" />
                        <a 
                          href={`tel:${dept.phone}`}
                          className="text-muted-foreground hover:text-foreground"
                        >
                          {dept.phone}
                        </a>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="font-semibold text-sm mb-3">Department Facilities</div>
                    <ul className="space-y-2">
                      {dept.facilities.map((facility, idx) => (
                        <li 
                          key={idx}
                          className="flex items-center gap-2 text-sm text-muted-foreground"
                        >
                          <div className="w-2 h-2 bg-primary" />
                          {facility}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
