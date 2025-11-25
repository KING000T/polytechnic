// Admissions page with course information and intake details
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

export default function Admissions() {
  const navigate = useNavigate();
  const courses = [
    {
      name: 'Diploma in Civil Engineering',
      duration: '3 Years',
      intake: 60,
      reservations: {
        general: 30,
        obc: 15,
        sc: 9,
        st: 6
      },
      eligibility: '10th pass with minimum 35% marks in Mathematics and Science'
    },
    {
      name: 'Diploma in Mechanical Engineering',
      duration: '3 Years',
      intake: 60,
      reservations: {
        general: 30,
        obc: 15,
        sc: 9,
        st: 6
      },
      eligibility: '10th pass with minimum 35% marks in Mathematics and Science'
    },
    {
      name: 'Diploma in Electrical Engineering',
      duration: '3 Years',
      intake: 60,
      reservations: {
        general: 30,
        obc: 15,
        sc: 9,
        st: 6
      },
      eligibility: '10th pass with minimum 35% marks in Mathematics and Science'
    },
    {
      name: 'Diploma in Computer Science Engineering',
      duration: '3 Years',
      intake: 60,
      reservations: {
        general: 30,
        obc: 15,
        sc: 9,
        st: 6
      },
      eligibility: '10th pass with minimum 35% marks in Mathematics and Science'
    },
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Admissions</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Join ABC Polytechnic and start your journey towards a successful technical career
          </p>
        </div>

        {/* Important Dates */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle>Important Dates 2025-26</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <div className="font-semibold mb-2">Application Start</div>
                <div className="text-muted-foreground">May 1, 2025</div>
              </div>
              <div>
                <div className="font-semibold mb-2">Application Deadline</div>
                <div className="text-muted-foreground">June 30, 2025</div>
              </div>
              <div>
                <div className="font-semibold mb-2">Classes Begin</div>
                <div className="text-muted-foreground">August 1, 2025</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Courses */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-8">Available Courses</h2>
          <div className="grid gap-6">
            {courses.map((course, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2">{course.name}</h3>
                      <div className="flex flex-wrap gap-2 mb-4">
                        <Badge variant="secondary">Duration: {course.duration}</Badge>
                        <Badge variant="secondary">Total Intake: {course.intake}</Badge>
                      </div>
                      <div className="mb-3">
                        <div className="font-semibold text-sm mb-2">Seat Reservations:</div>
                        <div className="flex flex-wrap gap-2">
                          <Badge variant="outline">General: {course.reservations.general}</Badge>
                          <Badge variant="outline">OBC: {course.reservations.obc}</Badge>
                          <Badge variant="outline">SC: {course.reservations.sc}</Badge>
                          <Badge variant="outline">ST: {course.reservations.st}</Badge>
                        </div>
                      </div>
                      <div>
                        <div className="font-semibold text-sm mb-1">Eligibility:</div>
                        <p className="text-sm text-muted-foreground">{course.eligibility}</p>
                      </div>
                    </div>
                    <Button onClick={() => navigate('/contact')}>Apply Now</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Admission Process */}
        <Card>
          <CardHeader>
            <CardTitle>Admission Process</CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="space-y-4">
              <li className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-primary text-primary-foreground flex items-center justify-center font-bold">1</div>
                <div>
                  <div className="font-semibold mb-1">Online Application</div>
                  <p className="text-sm text-muted-foreground">Fill out the online application form with required details and documents</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-primary text-primary-foreground flex items-center justify-center font-bold">2</div>
                <div>
                  <div className="font-semibold mb-1">Document Verification</div>
                  <p className="text-sm text-muted-foreground">Submit original documents for verification at the institute</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-primary text-primary-foreground flex items-center justify-center font-bold">3</div>
                <div>
                  <div className="font-semibold mb-1">Merit List</div>
                  <p className="text-sm text-muted-foreground">Admission based on merit list prepared from 10th board examination marks</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-primary text-primary-foreground flex items-center justify-center font-bold">4</div>
                <div>
                  <div className="font-semibold mb-1">Fee Payment</div>
                  <p className="text-sm text-muted-foreground">Pay the admission fee to confirm your seat</p>
                </div>
              </li>
            </ol>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
