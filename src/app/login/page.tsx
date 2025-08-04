import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import LoginForm from "@/components/LoginForm";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Navigation />

      <div className="py-16">
        <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Sign In
            </h1>
            <p className="text-gray-600">
              Access your account to view orders, manage bookings, and explore exclusive content
            </p>
          </div>

          <LoginForm redirectTo="/account" />
        </div>
      </div>

      <Footer />
    </div>
  );
}
