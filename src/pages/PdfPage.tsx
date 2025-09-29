import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Download, Home, CheckCircle } from "lucide-react";

const PdfPage = () => {
  const [userData, setUserData] = useState<any>(null);
  const [showThankYou, setShowThankYou] = useState(true);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    const storedUserData = sessionStorage.getItem("userData");
    const paymentCompleted = sessionStorage.getItem("paymentCompleted");
    
    if (!storedUserData || !paymentCompleted) {
      navigate("/");
      return;
    }
    
    setUserData(JSON.parse(storedUserData));

    // Show thank you message for 3 seconds
    const timer = setTimeout(() => {
      setShowThankYou(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate]);

  const handleDownload = () => {
    // In a real application, you would trigger the actual PDF download here
    toast({
      title: "Download Started",
      description: "Your ALL IN ONE CODE GUIDE is downloading...",
    });
    
    // Download the actual PDF file
    const link = document.createElement('a');
    link.href = '/ALL_IN_ONE_CODE_FOR_BEGINERS.pdf';
    link.download = 'ALL_IN_ONE_CODE_FOR_BEGINERS.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleBackToHome = () => {
    // Clear session data and redirect to home
    sessionStorage.removeItem("userData");
    sessionStorage.removeItem("paymentCompleted");
    navigate("/");
  };

  if (!userData) {
    return <div>Loading...</div>;
  }

  if (showThankYou) {
    return (
      <div className="min-h-screen bg-gradient-primary flex items-center justify-center p-4 animate-fade-in-up">
        <Card className="w-full max-w-md bg-gradient-card border-border/20 shadow-2xl text-center">
          <CardContent className="pt-8 pb-8 space-y-6">
            <div className="mx-auto w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center animate-scale-in">
              <CheckCircle className="w-12 h-12 text-green-400" />
            </div>
            
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2">
                Thank You for Purchasing!
              </h2>
              <p className="text-muted-foreground">
                Hi {userData.name}, your purchase is confirmed.
              </p>
            </div>
            
            <div className="animate-pulse">
              <p className="text-sm text-muted-foreground">
                Preparing your download...
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-primary p-4 animate-slide-in-left">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <Card className="bg-gradient-card border-border/20 shadow-lg">
          <CardHeader>
            <CardTitle className="text-center">
              <span className="bg-gradient-primary bg-clip-text text-transparent text-2xl font-bold">
                ALL IN ONE CODE GUIDE
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent className="flex justify-between items-center">
            <div>
              <p className="text-foreground font-medium">Welcome, {userData.name}!</p>
              <p className="text-muted-foreground text-sm">Enjoy your comprehensive coding guide</p>
            </div>
            <div className="flex gap-3">
              <Button
                onClick={handleDownload}
                className="bg-gradient-button hover:opacity-90 text-primary-foreground font-semibold transition-all duration-300 hover:scale-105"
              >
                <Download className="w-4 h-4 mr-2" />
                Download PDF
              </Button>
              <Button
                onClick={handleBackToHome}
                variant="outline"
                className="border-border/50 hover:bg-secondary/20"
              >
                <Home className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* PDF Viewer Area */}
        <Card className="bg-gradient-card border-border/20 shadow-lg min-h-[600px]">
          <CardContent className="p-6">
            <iframe 
              src="/ALL_IN_ONE_CODE_FOR_BEGINERS.pdf"
              className="w-full h-[600px] border-0 rounded-lg"
              title="ALL IN ONE CODE GUIDE PDF"
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PdfPage;