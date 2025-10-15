import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SectionLight, SectionDark } from "@/components/SectionWrappers";
import { Search, HelpCircle, Zap, Shield, Truck, CreditCard } from "lucide-react";
import { Link } from "wouter";

export default function FAQ() {
  const [searchTerm, setSearchTerm] = useState("");

  const faqCategories = [
    {
      title: "Getting Started",
      icon: <Zap className="w-5 h-5" />,
      questions: [
        {
          question: "How do I install my ASTRA device?",
          answer: "All ASTRA devices come with professional installation included. Our certified technicians will schedule a convenient time to install your device, typically within 2-3 business days of delivery. The installation process takes 30-60 minutes and includes device setup, calibration, and training."
        },
        {
          question: "Which ASTRA product is right for me?",
          answer: "The best ASTRA product depends on your driving needs: ASTRA-AI Driver Coach is perfect for daily driving improvement, ASTRA-PREDICT helps with maintenance, ASTRA-GUARD provides emergency protection, ASTRA-TESLA Pro is optimized for Tesla owners, and ASTRA-COMMERCIAL serves business fleets."
        },
        {
          question: "Do I need a subscription for AI features?",
          answer: "Most ASTRA devices include a one-time hardware cost plus a monthly AI service subscription. The subscription covers cloud AI processing, regular software updates, 24/7 monitoring, and customer support. Some basic features work offline without a subscription."
        }
      ]
    },
    {
      title: "Technical Support",
      icon: <Shield className="w-5 h-5" />,
      questions: [
        {
          question: "How does the AI learn my driving patterns?",
          answer: "ASTRA's AI uses machine learning to analyze your driving patterns over the first 2-3 weeks. It learns your routes, driving style, vehicle characteristics, and preferences to provide personalized coaching and predictions. All data is processed securely and never shared with third parties."
        },
        {
          question: "What happens if my device loses internet connection?",
          answer: "ASTRA devices have offline capabilities for core safety features. Emergency detection, basic coaching, and critical alerts continue to work without internet. However, advanced AI features, predictive maintenance, and cloud-based learning require an active internet connection."
        },
        {
          question: "How accurate is the predictive maintenance?",
          answer: "ASTRA-PREDICT has a 94% accuracy rate for predicting major vehicle issues 2-8 weeks before they occur. The system analyzes thousands of data points from your vehicle's sensors, driving patterns, and maintenance history to identify potential problems early."
        }
      ]
    },
    {
      title: "Billing & Subscription",
      icon: <CreditCard className="w-5 h-5" />,
      questions: [
        {
          question: "Can I cancel my subscription anytime?",
          answer: "Yes, you can cancel your AI service subscription at any time through your account dashboard or by contacting customer support. Your device will continue to work with basic offline features, but advanced AI capabilities will be disabled."
        },
        {
          question: "Do you offer family or multi-vehicle discounts?",
          answer: "Yes! We offer significant discounts for multiple vehicles. The ASTRA-INSIGHT Fleet Manager provides family plans starting at 30% off for 2+ vehicles. Commercial customers with 5+ vehicles receive enterprise pricing with additional fleet management features."
        },
        {
          question: "What's included in the 30-day money-back guarantee?",
          answer: "Our 30-day guarantee covers the full purchase price including installation. If you're not completely satisfied with your ASTRA device, we'll remove it at no charge and provide a full refund. Monthly subscription fees are prorated and refunded as well."
        }
      ]
    },
    {
      title: "Installation & Setup",
      icon: <Truck className="w-5 h-5" />,
      questions: [
        {
          question: "Will installation damage my vehicle?",
          answer: "No, our certified technicians use non-invasive installation methods that won't damage your vehicle or void your warranty. Most devices connect through standard OBD2 ports or use magnetic mounts. Installation is completely reversible if needed."
        },
        {
          question: "How long does installation take?",
          answer: "Professional installation typically takes 30-60 minutes depending on your vehicle and the ASTRA device. This includes physical installation, device pairing, calibration, system testing, and a brief training session on how to use your new AI features."
        },
        {
          question: "Can I install the device myself?",
          answer: "While some ASTRA devices support self-installation, we strongly recommend professional installation to ensure optimal performance and safety. Professional installation is included in all device purchases and includes calibration and setup that's difficult to do correctly without specialized tools."
        }
      ]
    }
  ];

  const filteredCategories = faqCategories.map(category => ({
    ...category,
    questions: category.questions.filter(
      q => searchTerm === "" || 
      q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      q.answer.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.questions.length > 0);

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <SectionLight>
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-6">
            <h1 className="text-4xl lg:text-6xl font-thin tracking-tight">
              Frequently Asked Questions
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Find answers to common questions about ASTRA's AI automotive technology.
            </p>
          </div>

          {/* Search */}
          <div className="relative max-w-lg mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              type="text"
              placeholder="Search frequently asked questions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-3 text-lg"
              data-testid="input-faq-search"
            />
          </div>
        </div>
      </SectionLight>

      {/* FAQ Content */}
      <SectionDark>
        <div className="max-w-4xl mx-auto space-y-12">
          {filteredCategories.length === 0 ? (
            <div className="text-center space-y-6">
              <div className="w-16 h-16 bg-background/10 rounded-2xl flex items-center justify-center mx-auto">
                <HelpCircle className="w-8 h-8 text-background/60" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-semibold text-background">
                  No results found
                </h3>
                <p className="text-background/80">
                  Try searching with different keywords or browse all categories below.
                </p>
              </div>
              <Button
                variant="outline"
                onClick={() => setSearchTerm("")}
                className="bg-background/10 border-background/20 text-background hover:bg-background/20"
              >
                Show All Questions
              </Button>
            </div>
          ) : (
            filteredCategories.map((category, categoryIndex) => (
              <div key={categoryIndex} className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-background/10 rounded-2xl flex items-center justify-center">
                    {category.icon}
                  </div>
                  <h2 className="text-2xl font-semibold text-background">
                    {category.title}
                  </h2>
                </div>

                <Accordion type="single" collapsible className="space-y-2">
                  {category.questions.map((faq, index) => (
                    <AccordionItem
                      key={index}
                      value={`${categoryIndex}-${index}`}
                      className="bg-background/5 rounded-lg border border-background/10"
                    >
                      <AccordionTrigger
                        className="px-6 py-4 text-left text-background hover:bg-background/10 hover:no-underline [&[data-state=open]]:bg-background/10"
                        data-testid={`accordion-trigger-${categoryIndex}-${index}`}
                      >
                        <span className="font-medium">{faq.question}</span>
                      </AccordionTrigger>
                      <AccordionContent className="px-6 pb-4 text-background/80 leading-relaxed">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))
          )}
        </div>
      </SectionDark>

      {/* Contact CTA */}
      <SectionLight className="text-center">
        <div className="max-w-2xl mx-auto space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl lg:text-4xl font-thin tracking-tight">
              Still Have Questions?
            </h2>
            <p className="text-lg text-muted-foreground">
              Our expert support team is here to help with any questions about ASTRA's AI automotive technology.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="text-lg px-8 py-4">
                Contact Support
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="text-lg px-8 py-4">
              Live Chat
            </Button>
          </div>

          <div className="text-sm text-muted-foreground">
            Available Monday-Friday, 9AM-6PM PST • Emergency support: 24/7
          </div>
        </div>
      </SectionLight>
    </div>
  );
}