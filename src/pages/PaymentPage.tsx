import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle, ArrowLeft } from "lucide-react";
const PaymentPage = () => {
  const [userData, setUserData] = useState<any>(null);
  const [paymentConfirmed, setPaymentConfirmed] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const productPrice = 99; // Price in your currency
  
  // UPI Payment Configuration - Replace with your actual UPI ID
  const upiId = "yourname@paytm"; // Replace with your actual UPI ID
  const merchantName = "ALL IN ONE CODE GUIDE";
  const transactionNote = "Payment for ALL IN ONE CODE GUIDE";
  
  // Generate UPI payment link with pre-filled amount
  const generateUPILink = () => {
    const upiLink = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(merchantName)}&am=${productPrice}&cu=INR&tn=${encodeURIComponent(transactionNote)}`;
    return upiLink;
  };
  
  // Generate QR code URL using QR Server API
  const generateQRCode = () => {
    const upiLink = generateUPILink();
    const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(upiLink)}`;
    return qrCodeUrl;
  };

  useEffect(() => {
    const storedUserData = sessionStorage.getItem("userData");
    if (!storedUserData) {
      navigate("/");
      return;
    }
    setUserData(JSON.parse(storedUserData));
  }, [navigate]);

  const handlePaymentConfirm = () => {
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setPaymentConfirmed(true);
      setIsProcessing(false);
      
      toast({
        title: "Payment Confirmed!",
        description: "Redirecting to your purchase...",
      });

      // Mark payment as completed and redirect
      setTimeout(() => {
        sessionStorage.setItem("paymentCompleted", "true");
        navigate("/pdf");
      }, 2000);
    }, 2000);
  };

  const handleBack = () => {
    navigate("/");
  };

  if (!userData) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-primary flex items-center justify-center p-4 animate-slide-in-right">
      <Card className="w-full max-w-lg bg-gradient-card border-border/20 shadow-2xl">
        <CardHeader className="text-center space-y-4">
          <Button
            variant="ghost"
            onClick={handleBack}
            className="absolute top-4 left-4 p-2 hover:bg-secondary/20"
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
          
          <div className="mx-auto w-16 h-16 bg-gradient-button rounded-full flex items-center justify-center mb-4">
            <svg className="w-8 h-8 text-primary-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
            </svg>
          </div>
          
          <CardTitle className="text-2xl font-bold text-foreground">
            Complete Your Purchase
          </CardTitle>
          
          <CardDescription className="text-muted-foreground">
            Hello {userData.name}, secure your copy of the ALL IN ONE CODE GUIDE
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {!paymentConfirmed ? (
            <>
              {/* Product Summary */}
              <div className="bg-secondary/20 rounded-lg p-4 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-foreground">ALL IN ONE CODE GUIDE</span>
                  <Badge variant="secondary" className="bg-primary/20 text-primary">Digital Product</Badge>
                </div>
                <div className="flex justify-between items-center text-lg font-bold">
                  <span>Total Amount:</span>
                  <span className="text-2xl bg-gradient-primary bg-clip-text text-transparent">₹{productPrice}</span>
                </div>
              </div>

              {/* QR Code Section */}
              <div className="text-center space-y-4">
                <h3 className="text-lg font-semibold text-foreground">Scan QR Code to Pay</h3>
                
                <div className="mx-auto w-48 h-48 bg-white rounded-lg p-2 flex items-center justify-center">
                  <img 
                    src={generateQRCode()} 
                    alt="UPI Payment QR Code with ₹99 pre-filled" 
                    className="w-full h-full object-contain rounded"
                  />
                </div>
                
                <div className="bg-primary/10 rounded-lg p-3 mx-4">
                  <p className="text-foreground font-semibold text-lg">
                    Pay Exactly: <span className="text-2xl bg-gradient-primary bg-clip-text text-transparent">₹{productPrice}</span>
                  </p>
                  <p className="text-muted-foreground text-sm mt-1">
                    Use any UPI app to scan and pay the above amount
                  </p>
                </div>
              </div>

              {/* Payment Confirmation */}
              <Button 
                onClick={handlePaymentConfirm}
                className="w-full bg-gradient-button hover:opacity-90 text-primary-foreground font-semibold py-3 transition-all duration-300 hover:scale-105"
                disabled={isProcessing}
              >
                {isProcessing ? "Verifying Payment..." : "I Have Completed Payment"}
              </Button>
            </>
          ) : (
            <div className="text-center space-y-6 py-8">
              <div className="mx-auto w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center animate-scale-in">
                <CheckCircle className="w-12 h-12 text-green-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground mb-2">Payment Confirmed!</h3>
                <p className="text-muted-foreground">Your purchase is being processed...</p>
              </div>
            </div>
          )}

          {/* User Info */}
          <div className="bg-secondary/10 rounded-lg p-3 text-sm">
            <p className="text-muted-foreground">
              <span className="font-medium">Email:</span> {userData.email}
            </p>
            <p className="text-muted-foreground">
              <span className="font-medium">Phone:</span> {userData.phone}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PaymentPage;