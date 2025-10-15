import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SectionLight, SectionDark } from "@/components/SectionWrappers";
import { Mail, Phone, MapPin, MessageCircle, Clock, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    category: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mock form submission
    toast({
      title: "Message Sent",
      description: "We'll get back to you within 24 hours.",
    });
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
      category: ''
    });
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <SectionLight>
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-6">
            <h1 className="text-4xl lg:text-6xl font-thin tracking-tight">
              Get in Touch
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Have questions about our AI automotive technology? 
              Our team of experts is here to help you drive safer and smarter.
            </p>
          </div>

          {/* Contact Methods */}
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <Card className="text-center">
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto">
                  <MessageCircle className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold">Live Chat</h3>
                <p className="text-sm text-muted-foreground">
                  Get instant answers from our AI experts
                </p>
                <Button variant="outline" size="sm" data-testid="button-live-chat">
                  Start Chat
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold">Phone Support</h3>
                <p className="text-sm text-muted-foreground">
                  Talk to our team directly
                </p>
                <div className="text-sm font-medium">1-800-ASTRATEQ</div>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold">Email Support</h3>
                <p className="text-sm text-muted-foreground">
                  We'll respond within 24 hours
                </p>
                <div className="text-sm font-medium">support@astrateq.com</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </SectionLight>

      {/* Contact Form */}
      <SectionDark>
        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Form */}
            <div className="space-y-8">
              <div className="space-y-6">
                <h2 className="text-3xl lg:text-4xl font-thin tracking-tight text-background">
                  Send us a Message
                </h2>
                <p className="text-lg text-background/80">
                  Fill out the form below and we'll get back to you as soon as possible.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-background">
                      Name *
                    </Label>
                    <Input
                      id="name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="bg-background/10 border-background/20 text-background placeholder:text-background/60"
                      placeholder="Your full name"
                      required
                      data-testid="input-name"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-background">
                      Email *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="bg-background/10 border-background/20 text-background placeholder:text-background/60"
                      placeholder="your@email.com"
                      required
                      data-testid="input-email"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category" className="text-background">
                    Category
                  </Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) => handleInputChange('category', value)}
                  >
                    <SelectTrigger className="bg-background/10 border-background/20 text-background" data-testid="select-category">
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sales">Sales Inquiry</SelectItem>
                      <SelectItem value="support">Technical Support</SelectItem>
                      <SelectItem value="installation">Installation Help</SelectItem>
                      <SelectItem value="billing">Billing Question</SelectItem>
                      <SelectItem value="partnership">Partnership</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject" className="text-background">
                    Subject *
                  </Label>
                  <Input
                    id="subject"
                    type="text"
                    value={formData.subject}
                    onChange={(e) => handleInputChange('subject', e.target.value)}
                    className="bg-background/10 border-background/20 text-background placeholder:text-background/60"
                    placeholder="Brief description of your inquiry"
                    required
                    data-testid="input-subject"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-background">
                    Message *
                  </Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => handleInputChange('message', e.target.value)}
                    className="bg-background/10 border-background/20 text-background placeholder:text-background/60 min-h-32"
                    placeholder="Please provide details about your inquiry..."
                    required
                    data-testid="textarea-message"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full text-lg py-4 bg-background text-foreground hover:bg-background/90"
                  data-testid="button-submit-contact"
                >
                  Send Message
                </Button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div className="space-y-6">
                <h3 className="text-2xl font-semibold text-background">
                  Contact Information
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 text-background/80">
                    <Mail className="w-5 h-5" />
                    <span>support@astrateq.com</span>
                  </div>
                  <div className="flex items-center gap-4 text-background/80">
                    <Phone className="w-5 h-5" />
                    <span>1-800-ASTRATEQ (1-800-278-7283)</span>
                  </div>
                  <div className="flex items-center gap-4 text-background/80">
                    <MapPin className="w-5 h-5" />
                    <span>San Francisco, CA</span>
                  </div>
                  <div className="flex items-center gap-4 text-background/80">
                    <Clock className="w-5 h-5" />
                    <span>Monday-Friday, 9AM-6PM PST</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-background">
                  Response Times
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-background/80">
                    <CheckCircle className="w-4 h-4 text-background" />
                    <span className="text-sm">Live Chat: Immediate</span>
                  </div>
                  <div className="flex items-center gap-3 text-background/80">
                    <CheckCircle className="w-4 h-4 text-background" />
                    <span className="text-sm">Email: Within 24 hours</span>
                  </div>
                  <div className="flex items-center gap-3 text-background/80">
                    <CheckCircle className="w-4 h-4 text-background" />
                    <span className="text-sm">Phone: Business hours</span>
                  </div>
                </div>
              </div>

              <div className="bg-background/10 rounded-2xl p-6 space-y-4">
                <h4 className="text-lg font-semibold text-background">
                  Emergency Support
                </h4>
                <p className="text-sm text-background/80">
                  For critical safety issues with your AI automotive devices, 
                  call our 24/7 emergency line: <strong>1-800-AI-SAFETY</strong>
                </p>
              </div>
            </div>
          </div>
        </div>
      </SectionDark>
    </div>
  );
}