import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ClassesHeader from "@/components/ClassesHeader";
import BookingCalendar from "@/components/BookingCalendar";
import ClassTypeSelector from "@/components/ClassTypeSelector";
import BookingForm from "@/components/BookingForm";

export default function ClassesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Navigation />
      <ClassesHeader />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Class Selection */}
          <div className="lg:col-span-1">
            <ClassTypeSelector />
          </div>

          {/* Calendar and Booking */}
          <div className="lg:col-span-2 space-y-8">
            <BookingCalendar />
            <BookingForm />
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
