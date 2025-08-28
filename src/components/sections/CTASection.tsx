import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles, CheckCircle } from 'lucide-react';

const benefits = [
  'No setup fees or hidden charges',
  '14-day free trial with all features',
  'Cancel anytime with one click',
  'Dedicated customer support'
];

export default function CTASection() {
  return (
    <section className="py-24 bg-gradient-to-br from-blue-600 via-blue-700 to-purple-700 text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center rounded-full bg-white/10 backdrop-blur-sm px-4 py-2 text-sm font-medium mb-8">
            <Sparkles className="h-4 w-4 mr-2" />
            Start Your Success Story Today
          </div>

          {/* Main heading */}
          <h2 className="text-3xl font-bold tracking-tight sm:text-5xl mb-6">
            Ready to Scale Your
            <span className="block">Affiliate Marketing?</span>
          </h2>

          {/* Description */}
          <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of successful marketers who use LinkFlow to create, manage, and optimize their affiliate campaigns with AI-powered tools.
          </p>

          {/* Benefits */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto mb-8">
            {benefits.map((benefit) => (
              <div key={benefit} className="flex items-center text-sm text-blue-100">
                <CheckCircle className="h-4 w-4 mr-3 text-green-400 flex-shrink-0" />
                {benefit}
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/dashboard">
              <Button size="lg" className="bg-white text-blue-700 hover:bg-blue-50 shadow-lg hover:shadow-xl transition-all duration-200 w-full sm:w-auto">
                Start Free Trial
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link to="/marketplace">
              <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10 w-full sm:w-auto">
                Explore Marketplace
              </Button>
            </Link>
          </div>

          {/* Trust indicators */}
          <div className="mt-12 pt-8 border-t border-white/20">
            <p className="text-sm text-blue-200 mb-4">
              Trusted by 50,000+ marketers worldwide
            </p>
            <div className="flex items-center justify-center space-x-8 opacity-60">
              <div className="text-xs">⭐⭐⭐⭐⭐ 4.9/5 Rating</div>
              <div className="text-xs">•</div>
              <div className="text-xs">99.9% Uptime</div>
              <div className="text-xs">•</div>
              <div className="text-xs">24/7 Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}