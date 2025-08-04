import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import RegisterForm from "@/components/RegisterForm";

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Navigation />

      <div className="py-16">
        <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Join Our Community
            </h1>
            <p className="text-gray-600">
              Create an account to purchase artwork, book classes, and stay connected with Ashm ARTorium
            </p>
          </div>

          <RegisterForm redirectTo="/account" />
        </div>
      </div>

      <Footer />
    </div>
  );
}
