import Link from "next/link";
import { ArrowRight, ChefHat } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Pricing from "@/components/pricing";
import { creditBenefits, features, testimonials } from "@/lib/data";
import { AnimatedTestimonialsDemo } from "@/components/AnimatedTestimonialsDemo";

export default function Home() {
  return (
    <div className="bg-background">
      <section className="relative overflow-hidden py-32">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <Badge
                variant="outline"
                className="bg-gradient-to-r from-pink-600/30 via-indigo-600/30 to-orange-500/30 border-white/20 px-4 py-2 text-white text-sm font-medium"
              >
                Chef services made simple
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Connect with chefs <br />
                <span className="gradient-title">anytime, anywhere</span>
              </h1>
              <p className="text-muted-foreground text-lg md:text-xl max-w-md">
                Where a love for food meets mastery in the kitchen — discover
                trusted chefs, book a private video consultation, and turn every
                meal into a memory worth savoring.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-gradient-to-r from-pink-600 via-violet-600 to-indigo-600 text-white hover:opacity-90"
                >
                  <Link href="/onboarding">
                    Get Started <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-border hover:bg-muted/80"
                >
                  <Link href="/chefs">Find Chefs</Link>
                </Button>
              </div>
            </div>

            <div className="relative h-[400px] lg:h-[500px] rounded-xl overflow-hidden">
  
              <AnimatedTestimonialsDemo/>
            </div>
          </div>
        </div>
      </section>

      {/* Discover Section with FocusCardsDemo */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Find Your Chef
            </h2>
            <p className="text-muted-foreground">
              Browse by chef specialty or view all available chefs
            </p>
          </div>
          <div className="max-w-6xl mx-auto mb-10">
          </div>
          <div className="flex justify-center">
            <Button asChild className="bg-orange-600 hover:bg-orange-700">
              <Link href="/chefs">Browse Chefs</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              How It Works
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Our platform makes chef booking effortless with just a few clicks
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="bg-card border-border transition-all duration-300"
              >
                <CardHeader className="pb-2">
                  <div className="bg-gradient-to-r from-pink-500/10 to-indigo-500/10 p-3 rounded-lg w-fit mb-4">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-xl font-semibold text-foreground">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section with orange medical styling */}
      <section id="pricing" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge
              variant="outline"
              className="bg-gradient-to-r from-pink-600/30 via-indigo-600/30 to-orange-500/30 border-white/20 px-4 py-1 text-white text-sm font-medium mb-4"
            >
              Affordable Chef Services
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Booking Packages
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Choose the perfect package that fits your dining or event needs
            </p>
          </div>

          <div className="mx-auto">
            {/* Clerk Pricing Table */}
            <Pricing />

            {/* Description */}
            <Card className="mt-12 bg-muted/20 border-border">
              <CardHeader>
                <CardTitle className="text-xl font-semibold text-foreground flex items-center">
                  <ChefHat className="h-5 w-5 mr-2 text-fuchsia-400" />
                  How Our Credit System Works
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {creditBenefits.map((benefit, index) => (
                    <li key={index} className="flex items-start">
                      <div className="mr-3 mt-1 bg-gradient-to-r from-pink-500/10 to-indigo-500/10 p-1 rounded-full">
                        <svg
                          className="h-4 w-4 text-cyan-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M5 13l4 4L19 7"
                          ></path>
                        </svg>
                      </div>
                      <p
                        className="text-muted-foreground"
                        dangerouslySetInnerHTML={{ __html: benefit }}
                      />
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials with orange medical accents */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
              <Badge
              variant="outline"
              className="bg-gradient-to-r from-pink-600/30 via-indigo-600/30 to-orange-500/30 border-white/20 px-4 py-1 text-white text-sm font-medium mb-4"
            >
              Success Stories
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              What Our Users Say
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Hear from users and chefs who use our platform
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className="border-border transition-all"
              >
                <CardContent className="pt-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-pink-500/10 to-indigo-500/10 flex items-center justify-center mr-4">
                      <span className="text-foreground font-bold">
                        {testimonial.initials}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">
                        {testimonial.name}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                  <p className="text-muted-foreground">
                    &quot;{testimonial.quote}&quot;
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section with colorful styling */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="bg-gradient-to-r from-pink-600/25 via-violet-600/25 to-indigo-600/25 border-border">
            <CardContent className="p-8 md:p-12 lg:p-16 relative overflow-hidden">
              <div className="text-center space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold gradient-title">
                  Ready to Cook Up Something Amazing?
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Join top chefs and start taking bookings today.
                </p>
                <div className="max-w-2xl relative z-10">
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                    Ready to plan your next culinary experience?
                  </h2>
                  <p className="text-lg text-muted-foreground mb-8">
                    Join thousands of users who have simplified their event and
                    catering bookings with our platform. Get started today and
                    experience chef services the way they should be.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button
                      asChild
                      size="lg"
                      className="bg-gradient-to-r from-pink-600 via-violet-600 to-indigo-600 text-white hover:opacity-90"
                    >
                      <Link href="/sign-up">Sign Up Now</Link>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      size="lg"
                      className="border-border hover:bg-muted/80"
                    >
                      <Link href="#pricing">View Pricing</Link>
                    </Button>
                  </div>
                </div>
              </div>

              {/* Decorative healthcare elements */}
              <div className="absolute right-0 top-0 w-[300px] h-[300px] bg-gradient-to-r from-pink-500/10 to-indigo-500/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
              <div className="absolute left-0 bottom-0 w-[200px] h-[200px] bg-gradient-to-r from-orange-500/10 to-rose-500/10 rounded-full blur-3xl -ml-10 -mb-10"></div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
