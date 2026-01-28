import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  BookOpen,
  Video,
  ClipboardCheck,
  Wifi,
  MapPin,
  Languages,
  Heart,
  Users,
  GraduationCap,
  Smartphone,
  Globe,
  Lightbulb,
  Target,
  TrendingUp,
  Award,
  Clock,
} from 'lucide-react';

export default function LandingPage() {
  const problems = [
    {
      icon: MapPin,
      title: 'Limited Access to Education',
      description: 'Many students in nomadic and rural communities lack access to quality educational resources and institutions.',
      solution: 'Access learning materials anytime, anywhere with our mobile-friendly platform.',
    },
    {
      icon: Wifi,
      title: 'Connectivity Challenges',
      description: 'Inconsistent internet access makes traditional online learning difficult for mobile communities.',
      solution: 'Download lectures and e-books for offline study when connectivity is limited.',
    },
    {
      icon: Languages,
      title: 'Language Barriers',
      description: 'Educational content often isn\'t available in local languages, creating barriers to learning.',
      solution: 'Multi-language support and culturally relevant content for diverse learners.',
    },
    {
      icon: Users,
      title: 'Lack of Personalized Support',
      description: 'Students miss out on individual attention and guidance from teachers.',
      solution: 'Get personalized feedback and remarks from instructors on your progress.',
    },
  ];

  const features = [
    {
      icon: Video,
      title: 'Video Lectures',
      description: 'High-quality video content you can watch anytime, with offline download options.',
    },
    {
      icon: BookOpen,
      title: 'Digital Library',
      description: 'Comprehensive e-book collection accessible on any device, even offline.',
    },
    {
      icon: ClipboardCheck,
      title: 'Self-Assessment',
      description: 'Interactive quizzes to test your knowledge and track your understanding.',
    },
    {
      icon: TrendingUp,
      title: 'Progress Tracking',
      description: 'Visual dashboards showing your learning journey and achievements.',
    },
    {
      icon: Clock,
      title: 'Flexible Learning',
      description: 'Learn at your own pace, on your own schedule, from anywhere.',
    },
    {
      icon: Smartphone,
      title: 'Mobile-First Design',
      description: 'Optimized for smartphones - learn on the device you already have.',
    },
  ];

  const impact = [
    {
      icon: Globe,
      title: 'Breaking Barriers',
      description: 'Education accessible to nomadic, pastoral, and remote communities.',
    },
    {
      icon: Lightbulb,
      title: 'Empowering Students',
      description: 'Tools and resources to take control of your learning journey.',
    },
    {
      icon: Heart,
      title: 'Building Futures',
      description: 'Creating opportunities for students who face educational challenges.',
    },
    {
      icon: Award,
      title: 'Achieving Goals',
      description: 'Supporting students to reach their full academic potential.',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b bg-card/50 backdrop-blur supports-[backdrop-filter]:bg-card/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-8 h-8 text-primary" />
              <span className="text-2xl font-bold text-primary">
                NomadEd
              </span>
            </div>
            <div className="flex items-center gap-4">
              <Link to="/login">
                <Button variant="ghost">Login</Button>
              </Link>
              <Link to="/register">
                <Button>Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="text-center space-y-6 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 text-accent-foreground text-sm font-medium border border-accent/30">
            <Heart className="w-4 h-4 text-accent" />
            <span>Education for Every Student, Everywhere</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight text-foreground">
            Learning Without Boundaries for{' '}
            <span className="text-primary">
              Nomadic Communities
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Empowering students from nomadic, pastoral, and remote communities with accessible, 
            flexible education. Learn at your own pace, wherever life takes you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link to="/register">
              <Button size="lg" className="text-lg px-8">
                Start Learning Free
              </Button>
            </Link>
            <Link to="/login">
              <Button size="lg" variant="outline" className="text-lg px-8">
                Sign In
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Problems We Solve Section */}
      <section className="bg-muted/30 py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Challenges We Address
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Understanding the unique educational barriers faced by nomadic and rural communities
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {problems.map((problem, index) => (
              <Card key={index} className="hover:shadow-md transition-all border-l-4 border-l-accent">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <problem.icon className="w-6 h-6 text-accent" />
                    </div>
                    <div className="space-y-2 flex-1">
                      <CardTitle className="text-xl">{problem.title}</CardTitle>
                      <CardDescription className="text-base leading-relaxed">
                        {problem.description}
                      </CardDescription>
                      <div className="pt-2 flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                        <p className="text-sm text-primary font-medium">
                          {problem.solution}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16 md:py-20">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Designed for Your Success
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Powerful yet simple tools that work for students in any environment
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="hover:shadow-md transition-all hover:border-primary/50">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
                <CardDescription className="leading-relaxed">{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* Impact Section */}
      <section className="bg-primary/5 py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Our Mission & Impact
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Creating educational opportunities for underserved communities
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {impact.map((item, index) => (
              <Card key={index} className="text-center hover:shadow-md transition-all bg-card/50">
                <CardHeader>
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <item.icon className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{item.title}</CardTitle>
                  <CardDescription className="leading-relaxed">{item.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Community Focus Section */}
      <section className="container mx-auto px-4 py-16 md:py-20">
        <Card className="bg-gradient-to-br from-primary/10 via-accent/10 to-secondary/10 border-primary/20">
          <CardContent className="p-8 md:p-12">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                Built for Nomadic & Gujjar Communities
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We understand the unique challenges faced by pastoral and nomadic communities. 
                NomadEd is designed to work with your lifestyle - whether you're moving with 
                livestock, living in remote areas, or facing connectivity challenges. Education 
                should never be limited by where you are or how you live.
              </p>
              <div className="grid md:grid-cols-3 gap-6 pt-6">
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-primary">100%</div>
                  <div className="text-sm text-muted-foreground">Mobile Accessible</div>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-primary">Offline</div>
                  <div className="text-sm text-muted-foreground">Learning Available</div>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-primary">Free</div>
                  <div className="text-sm text-muted-foreground">For All Students</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16 md:py-20">
        <Card className="bg-primary text-primary-foreground border-none shadow-lg">
          <CardContent className="p-8 md:p-12 text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">
              Ready to Start Your Learning Journey?
            </h2>
            <p className="text-lg opacity-90 max-w-2xl mx-auto leading-relaxed">
              Join NomadEd today and access quality education designed for your lifestyle. 
              No matter where you are, your education journey starts here.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link to="/register">
                <Button size="lg" variant="secondary" className="text-lg px-8">
                  Create Free Account
                </Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10">
                  Sign In
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t bg-muted/30">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-6 h-6 text-primary" />
              <span className="font-semibold text-foreground">NomadEd</span>
              <span className="text-sm text-muted-foreground ml-2">Education Without Boundaries</span>
            </div>
            <div className="text-sm text-muted-foreground">
              © 2025 NomadEd. Empowering communities through accessible education.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
