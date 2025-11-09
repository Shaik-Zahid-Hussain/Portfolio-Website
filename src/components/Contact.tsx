import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Send, Clock, MessageCircle, Sparkles, Zap } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise(resolve => setTimeout(resolve, 1000));

    toast({
      title: "Message sent successfully!",
      description: "Thank you for reaching out. I'll get back to you soon.",
    });

    setFormData({ name: '', email: '', message: '' });
    setIsSubmitting(false);
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      value: 'zahidhussain6@gmail.com',
      color: 'from-blue-500 to-purple-600'
    },
    {
      icon: Clock,
      title: 'Response Time',
      value: 'Usually within 24 hours',
      color: 'from-green-500 to-teal-600'
    },
    {
      icon: MessageCircle,
      title: 'Best For',
      value: 'Project collaborations & opportunities',
      color: 'from-orange-500 to-red-600'
    }
  ];

  return (
    <section id="contact" className="py-20 relative overflow-hidden">
      {/* Modern Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/30"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Enhanced Section Header */}
          <div className="text-center mb-20 animate-fade-in">
            <div className="inline-flex items-center space-x-3 mb-6">
              <Zap className="w-8 h-8 text-blue-500 animate-pulse" />
              <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Let's Connect
              </h2>
              <Sparkles className="w-8 h-8 text-purple-500 animate-pulse" style={{animationDelay: '1s'}} />
            </div>
            <div className="w-32 h-1.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 mx-auto rounded-full shadow-lg"></div>
            <p className="text-lg text-gray-600 mt-6 max-w-2xl mx-auto font-medium">
              Ready to collaborate? Let's build something amazing together!
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Enhanced Contact Info */}
            <div className="animate-fade-in">
              <div className="glass p-10 rounded-3xl shadow-2xl hover:shadow-purple-500/20 transition-all duration-500 border border-white/20">
                <div className="text-center mb-10">
                  <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-6 rounded-3xl w-fit mx-auto shadow-xl mb-6">
                    <Mail className="w-12 h-12 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-3">
                    Get in Touch
                  </h3>
                  <p className="text-gray-600 text-lg">I'm always open to new opportunities and collaborations</p>
                </div>

                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="group">
                      <div className="bg-white/60 p-6 rounded-2xl hover:bg-white/80 transition-all duration-300 hover:scale-105">
                        <div className="flex items-center space-x-4">
                          <div className={`bg-gradient-to-r ${info.color} p-3 rounded-2xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                            <info.icon className="w-6 h-6 text-white" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-bold text-gray-800 mb-1">{info.title}</h4>
                            <p className="text-gray-600 font-medium">{info.value}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Enhanced Contact Form */}
            <div className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <div className="glass p-10 rounded-3xl shadow-2xl hover:shadow-purple-500/20 transition-all duration-500 border border-white/20">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-2">
                    Send me a message
                  </h3>
                  <p className="text-gray-600">I'd love to hear about your project</p>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div>
                    <label htmlFor="name" className="block text-sm font-bold text-gray-700 mb-3">
                      Full Name
                    </label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="bg-white/80 border-2 border-gray-200 focus:border-blue-500 focus:bg-white transition-all duration-300 rounded-xl py-4 text-lg"
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-bold text-gray-700 mb-3">
                      Email Address
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="bg-white/80 border-2 border-gray-200 focus:border-blue-500 focus:bg-white transition-all duration-300 rounded-xl py-4 text-lg"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-bold text-gray-700 mb-3">
                      Message
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={6}
                      className="bg-white/80 border-2 border-gray-200 focus:border-blue-500 focus:bg-white transition-all duration-300 rounded-xl p-4 text-lg resize-none"
                      placeholder="Tell me about your project or how I can help you..."
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 text-white text-xl py-6 rounded-2xl shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105 font-bold"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-3"></div>
                        Sending Message...
                      </>
                    ) : (
                      <>
                        <Send className="mr-3" size={24} />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
