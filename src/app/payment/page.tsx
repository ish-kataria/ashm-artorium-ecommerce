"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import StripePaymentForm from "@/components/StripePaymentForm";
import PayPalPaymentForm from "@/components/PayPalPaymentForm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/contexts/CartContext";
import { emailService } from "@/services/emailService";
import {
  CreditCard,
  Shield,
  CheckCircle,
  ArrowLeft,
  Lock,
  AlertCircle
} from "lucide-react";

// Component that uses useSearchParams
function PaymentContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { state, dispatch } = useCart();
  const [paymentMethod, setPaymentMethod] = useState<"stripe" | "paypal">("stripe");
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string>("");

  // Mock customer data - in real app, this would come from form or auth state
  const customerData = {
    email: searchParams.get("email") || "customer@example.com",
    name: searchParams.get("name") || "John Doe",
    firstName: "John",
    lastName: "Doe"
  };

  const subtotal = state.total;
  const shipping = subtotal >= 500 ? 0 : 25;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  useEffect(() => {
    if (state.items.length === 0) {
      router.push('/cart');
    }
  }, [state.items.length, router]);

  const handlePaymentSuccess = async (paymentId: string) => {
    setIsProcessing(true);

    try {
      // Generate order ID
      const orderId = `ART-${Date.now()}`;

      // Send order confirmation email
      await emailService.sendOrderConfirmation({
        orderId,
        customerName: customerData.name,
        customerEmail: customerData.email,
        items: state.items.map(item => ({
          title: item.title,
          price: item.price,
          quantity: item.quantity
        })),
        total,
        shippingAddress: {
          firstName: customerData.firstName,
          lastName: customerData.lastName,
          address: "123 Main St",
          city: "Minneapolis",
          state: "MN",
          zip: "55401"
        }
      });

      // Clear cart
      dispatch({ type: 'CLEAR_CART' });

      // Redirect to confirmation
      router.push(`/order-confirmation?order=${orderId}&payment=${paymentId}`);
    } catch (error) {
      console.error("Post-payment processing failed:", error);
      setError("Order confirmation failed. Please contact support.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handlePaymentError = (errorMessage: string) => {
    setError(errorMessage);
  };

  if (state.items.length === 0) {
    return (
      <div className="py-16">
        <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardContent className="p-8 text-center">
              <AlertCircle className="h-16 w-16 mx-auto mb-4 text-orange-500" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Cart is Empty</h3>
              <p className="text-gray-600 mb-6">
                Add items to your cart before proceeding to payment.
              </p>
              <Button onClick={() => router.push('/shop')}>
                Continue Shopping
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={() => router.back()}
            className="mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Checkout
          </Button>

          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Complete Your Payment
          </h1>
          <p className="text-gray-600">
            Choose your preferred payment method to complete your order
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Payment Methods */}
          <div className="lg:col-span-2">
            <Tabs value={paymentMethod} onValueChange={(value) => setPaymentMethod(value as "stripe" | "paypal")}>
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="stripe" className="flex items-center gap-2">
                  <CreditCard className="h-4 w-4" />
                  Credit Card
                </TabsTrigger>
                <TabsTrigger value="paypal" className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-blue-600 rounded flex items-center justify-center">
                    <span className="text-white text-xs font-bold">P</span>
                  </div>
                  PayPal
                </TabsTrigger>
              </TabsList>

              {/* Error Display */}
              {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="h-5 w-5 text-red-600" />
                    <p className="text-red-800 font-medium">Payment Error</p>
                  </div>
                  <p className="text-red-700 mt-1">{error}</p>
                </div>
              )}

              <TabsContent value="stripe">
                <StripePaymentForm
                  amount={total}
                  onSuccess={handlePaymentSuccess}
                  onError={handlePaymentError}
                  customerEmail={customerData.email}
                  customerName={customerData.name}
                />
              </TabsContent>

              <TabsContent value="paypal">
                <PayPalPaymentForm
                  amount={total}
                  onSuccess={handlePaymentSuccess}
                  onError={handlePaymentError}
                  customerEmail={customerData.email}
                />
              </TabsContent>
            </Tabs>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Items */}
                <div className="space-y-3">
                  {state.items.map((item) => (
                    <div key={item.id} className="flex justify-between items-start">
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900 text-sm">{item.title}</h4>
                        <p className="text-xs text-gray-600">{item.size}</p>
                        <p className="text-xs text-gray-600">Qty: {item.quantity}</p>
                      </div>
                      <span className="font-medium text-gray-900">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t pt-4 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-medium">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Shipping</span>
                    <span className="font-medium">
                      {shipping === 0 ? (
                        <span className="text-green-600">Free</span>
                      ) : (
                        `$${shipping.toFixed(2)}`
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Tax</span>
                    <span className="font-medium">${tax.toFixed(2)}</span>
                  </div>
                  <div className="border-t pt-2 flex justify-between font-semibold text-lg">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                {/* Security Features */}
                <div className="border-t pt-4 space-y-3">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Shield className="h-4 w-4 text-green-600" />
                    <span>SSL Encrypted & Secure</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span>30-Day Return Policy</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Lock className="h-4 w-4 text-green-600" />
                    <span>Certificate of Authenticity</span>
                  </div>
                </div>

                {/* Payment Method Badge */}
                <div className="border-t pt-4">
                  <div className="flex items-center justify-center">
                    <Badge variant="secondary" className="flex items-center gap-1">
                      {paymentMethod === "stripe" ? (
                        <>
                          <CreditCard className="h-3 w-3" />
                          Secured by Stripe
                        </>
                      ) : (
                        <>
                          <div className="w-3 h-3 bg-blue-600 rounded flex items-center justify-center">
                            <span className="text-white text-xs font-bold">P</span>
                          </div>
                          PayPal Protection
                        </>
                      )}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

// Loading fallback component
function PaymentLoading() {
  return (
    <div className="py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded mb-4 w-1/4"></div>
          <div className="h-6 bg-gray-200 rounded mb-8 w-1/2"></div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="h-64 bg-gray-200 rounded"></div>
            </div>
            <div className="lg:col-span-1">
              <div className="h-96 bg-gray-200 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PaymentPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Navigation />

      <Suspense fallback={<PaymentLoading />}>
        <PaymentContent />
      </Suspense>

      <Footer />
    </div>
  );
}
