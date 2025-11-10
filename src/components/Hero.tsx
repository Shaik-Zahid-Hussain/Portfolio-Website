import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
const profilePhoto = '/favicon.jpg';

const Hero = () => {
  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = '/AI Zahid hussain Resume.pdf';
    link.download = 'AI Zahid hussain Resume.pdf';
    link.click();
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-slate-800">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          {/* Profile Image */}
          <div className="mb-8">
            <div className="w-48 h-48 mx-auto rounded-full overflow-hidden border-4 border-gray-200 shadow-lg">
              <img
                src={profilePhoto}
                alt="Shaik Zahid Hussain"
                className="w-full h-full object-cover scale-105"
                style={{ objectPosition: '50% 20%' }}
              />
            </div>
          </div>

          {/* Main Content */}
          <div className="mb-12">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Shaik Zahid Hussain
            </h1>
            
            <h2 className="text-xl md:text-2xl text-blue-400 font-semibold mb-2">
              AI & ML Engineer
            </h2>
            
            <p className="text-lg text-gray-300 mb-6">
              AI & ML Engineer passionate about turning data into real-world insights using Python and Spark.
            </p>
            

          </div>

          {/* CTA Button */}
          <div className="mb-16">
            <Button
              size="lg"
              onClick={handleDownloadResume}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg font-medium hover:scale-105 hover:shadow-xl transition-all duration-300"
            >
              <Download className="mr-2" size={20} />
              Download Resume
            </Button>
          </div>

          {/* Scroll Indicator */}
          <div className="animate-bounce">
            <div className="w-6 h-10 border-2 border-blue-600 rounded-full mx-auto flex justify-center">
              <div className="w-1 h-3 bg-blue-600 rounded-full mt-2"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
