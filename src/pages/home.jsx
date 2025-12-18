import React from "react";
import { Link } from "react-router-dom";
import {
  Typography,
  Button,
  Card,
  CardBody,
} from "@material-tailwind/react";
import {
  ChartBarIcon,
  UserGroupIcon,
  ShieldCheckIcon,
  RocketLaunchIcon,
  CheckCircleIcon,
} from "@heroicons/react/24/solid";
import { Navbar, Footer } from "@/widgets/layout";

export function Home() {
  const features = [
    {
      icon: ChartBarIcon,
      title: "Analytics Dashboard",
      description: "Get real-time insights and analytics to make data-driven decisions for your business.",
    },
    {
      icon: UserGroupIcon,
      title: "Team Collaboration",
      description: "Work seamlessly with your team members and manage projects efficiently.",
    },
    {
      icon: ShieldCheckIcon,
      title: "Secure & Reliable",
      description: "Your data is protected with enterprise-grade security and 99.9% uptime guarantee.",
    },
    {
      icon: RocketLaunchIcon,
      title: "Fast Performance",
      description: "Lightning-fast load times and smooth user experience across all devices.",
    },
  ];

  const benefits = [
    "Real-time data synchronization",
    "Advanced reporting and analytics",
    "Customizable dashboard layouts",
    "Mobile-responsive design",
    "24/7 customer support",
    "Regular feature updates",
  ];

  const navbarRoutes = [
    {
      name: "Features",
      path: "#features",
      icon: null,
    },
    {
      name: "About",
      path: "#about",
      icon: null,
    },
    {
      name: "Contact",
      path: "#contact",
      icon: null,
    },
  ];

  const footerRoutes = [
    { name: "Privacy Policy", path: "#" },
    { name: "Terms of Service", path: "#" },
    { name: "Documentation", path: "#" },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar
        brandName="WUABOX"
        routes={navbarRoutes}
        action={
          <div>
            <Link to="/auth/sign-in" className="mr-2">
              <Button variant="text" size="sm">
                Sign In
              </Button>
            </Link>
            <Link to="/auth/sign-up">
              <Button variant="gradient" size="sm">
                Get Started
              </Button>
            </Link>
          </div>
        }
      />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-gray-50 via-white to-blue-gray-50 py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="w-full lg:w-1/2">
              <Typography
                variant="h1"
                className="text-4xl md:text-5xl lg:text-6xl font-bold text-blue-gray-900 mb-6"
              >
                Manage Your Business
                <span className="text-blue-500"> Smarter</span>
              </Typography>
              <Typography
                variant="lead"
                className="text-lg md:text-xl text-blue-gray-600 mb-8"
              >
                Streamline your workflow with our powerful dashboard. Get insights, manage projects, and collaborate with your team—all in one place.
              </Typography>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/auth/sign-up">
                  <Button size="lg" variant="gradient" className="w-full sm:w-auto">
                    Start Free Trial
                  </Button>
                </Link>
                <Link to="/auth/sign-in">
                  <Button size="lg" variant="outlined" className="w-full sm:w-auto">
                    Sign In
                  </Button>
                </Link>
              </div>
              <div className="mt-8 flex items-center gap-6 text-sm text-blue-gray-600">
                <div className="flex items-center gap-2">
                  <CheckCircleIcon className="h-5 w-5 text-green-500" />
                  <span>No credit card required</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircleIcon className="h-5 w-5 text-green-500" />
                  <span>14-day free trial</span>
                </div>
              </div>
            </div>
            <div className="w-full lg:w-1/2 mt-8 lg:mt-0">
              <div className="relative">
                <img
                  src="/img/background-image.png"
                  alt="Dashboard Preview"
                  className="rounded-2xl shadow-2xl w-full"
                />
                <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-lg p-4 hidden lg:block">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center">
                      <ChartBarIcon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <Typography variant="small" className="font-semibold text-blue-gray-900">
                        Real-time Analytics
                      </Typography>
                      <Typography variant="small" className="text-blue-gray-600">
                        Live updates
                      </Typography>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Typography variant="h2" className="text-3xl md:text-4xl font-bold text-blue-gray-900 mb-4">
              Everything You Need
            </Typography>
            <Typography variant="lead" className="text-lg text-blue-gray-600 max-w-2xl mx-auto">
              Powerful features designed to help you work more efficiently and make better decisions.
            </Typography>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map(({ icon, title, description }, index) => (
              <Card key={index} className="border border-blue-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <CardBody className="p-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center mb-4">
                    {React.createElement(icon, {
                      className: "h-6 w-6 text-white",
                    })}
                  </div>
                  <Typography variant="h5" className="mb-2 text-blue-gray-900">
                    {title}
                  </Typography>
                  <Typography variant="small" className="text-blue-gray-600">
                    {description}
                  </Typography>
                </CardBody>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section id="about" className="py-20 bg-gradient-to-br from-blue-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="w-full lg:w-1/2">
              <img
                src="/img/home-decor-1.jpeg"
                alt="Team Collaboration"
                className="rounded-2xl shadow-xl w-full"
              />
            </div>
            <div className="w-full lg:w-1/2">
              <Typography variant="h2" className="text-3xl md:text-4xl font-bold text-blue-gray-900 mb-6">
                Built for Modern Teams
              </Typography>
              <Typography variant="lead" className="text-lg text-blue-gray-600 mb-8">
                Our platform is designed with your team in mind. Collaborate seamlessly, share insights, and achieve your goals faster.
              </Typography>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircleIcon className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <Typography variant="paragraph" className="text-blue-gray-700">
                      {benefit}
                    </Typography>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Link to="/auth/sign-up">
                  <Button size="lg" variant="gradient">
                    Get Started Today
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-500 to-blue-700">
        <div className="container mx-auto px-4 text-center">
          <Typography variant="h2" className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Get Started?
          </Typography>
          <Typography variant="lead" className="text-lg text-blue-50 mb-8 max-w-2xl mx-auto">
            Join thousands of teams already using our platform to streamline their workflow and boost productivity.
          </Typography>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/auth/sign-up">
              <Button size="lg" variant="filled" color="white" className="text-blue-700">
                Start Free Trial
              </Button>
            </Link>
            <Link to="/auth/sign-in">
              <Button size="lg" variant="outlined" color="white" className="border-white text-white hover:bg-white/10">
                Sign In
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer
        brandName="WUABOX"
        brandLink="#"
        routes={footerRoutes}
      />
    </div>
  );
}

export default Home;

