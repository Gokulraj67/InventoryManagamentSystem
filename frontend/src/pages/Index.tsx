import { Link } from "react-router-dom";
import { ShoppingBag, TrendingUp, Zap, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-50 to-slate-100">
      {/* Hero Section */}
      <section className="flex-1 flex items-center justify-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="space-y-6">
                <h1 className="text-5xl md:text-6xl font-bold text-slate-900 leading-tight">
                  Welcome to{" "}
                  <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                    Gokul's
                  </span>
                  <br />
                  Department Store
                </h1>
                <p className="text-xl text-slate-600 leading-relaxed">
                  Your one-stop destination for quality products. Manage your inventory efficiently
                  with our modern, intuitive management system.
                </p>
              </div>

              {/* Call to Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
                  <Link to="/dashboard">Get Started</Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link to="/products">View Products</Link>
                </Button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 pt-8">
                <div className="space-y-2">
                  <p className="text-3xl font-bold text-blue-600">1000+</p>
                  <p className="text-sm text-slate-600">Products</p>
                </div>
                <div className="space-y-2">
                  <p className="text-3xl font-bold text-blue-600">50+</p>
                  <p className="text-sm text-slate-600">Brands</p>
                </div>
                <div className="space-y-2">
                  <p className="text-3xl font-bold text-blue-600">99%</p>
                  <p className="text-sm text-slate-600">Uptime</p>
                </div>
              </div>
            </div>

            {/* Right Visual */}
            <div className="hidden md:flex justify-center">
              <div className="relative">
                {/* Gradient Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-3xl blur-2xl opacity-20"></div>

                {/* Hero Image Container */}
                <div className="relative bg-gradient-to-br from-blue-500 to-cyan-500 rounded-3xl p-8 shadow-2xl">
                  <div className="bg-white rounded-2xl p-12 space-y-6">
                    <div className="space-y-4">
                      <div className="h-4 bg-slate-200 rounded-full w-3/4"></div>
                      <div className="h-4 bg-slate-200 rounded-full w-full"></div>
                      <div className="h-4 bg-slate-200 rounded-full w-5/6"></div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="h-20 bg-blue-100 rounded-lg flex items-center justify-center">
                        <ShoppingBag size={40} className="text-blue-600" />
                      </div>
                      <div className="h-20 bg-cyan-100 rounded-lg flex items-center justify-center">
                        <TrendingUp size={40} className="text-cyan-600" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Why Choose Us?
            </h2>
            <p className="text-lg text-slate-600">
              Experience the difference with our comprehensive inventory management solution
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Feature 1 */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 space-y-4 hover:shadow-lg transition">
              <div className="w-14 h-14 bg-blue-600 rounded-lg flex items-center justify-center">
                <ShoppingBag className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-semibold text-slate-900">Easy Management</h3>
              <p className="text-slate-600">Manage your entire product inventory with ease</p>
            </div>

            {/* Feature 2 */}
            <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 rounded-xl p-8 space-y-4 hover:shadow-lg transition">
              <div className="w-14 h-14 bg-cyan-600 rounded-lg flex items-center justify-center">
                <TrendingUp className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-semibold text-slate-900">Real-time Analytics</h3>
              <p className="text-slate-600">Get insights with real-time data tracking</p>
            </div>

            {/* Feature 3 */}
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-8 space-y-4 hover:shadow-lg transition">
              <div className="w-14 h-14 bg-purple-600 rounded-lg flex items-center justify-center">
                <Zap className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-semibold text-slate-900">Lightning Fast</h3>
              <p className="text-slate-600">Experience blazing fast performance</p>
            </div>

            {/* Feature 4 */}
            <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl p-8 space-y-4 hover:shadow-lg transition">
              <div className="w-14 h-14 bg-emerald-600 rounded-lg flex items-center justify-center">
                <Award className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-semibold text-slate-900">Enterprise Grade</h3>
              <p className="text-slate-600">Trusted by businesses of all sizes</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-cyan-600 py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl text-blue-100">
              Start managing your inventory like a pro today
            </p>
          </div>
          <Button asChild size="lg" className="bg-white text-blue-600 hover:bg-slate-100">
            <Link to="/dashboard">Access Dashboard</Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Index;
