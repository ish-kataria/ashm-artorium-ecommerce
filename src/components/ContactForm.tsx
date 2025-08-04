"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import {
  MessageCircle,
  Send,
  CheckCircle,
  Calendar,
  ShoppingBag,
  Palette,
  Users
} from "lucide-react";

const inquiryTypes = [
  { value: "class-booking", label: "Class Booking", icon: Calendar },
  { value: "commission", label: "Commission Artwork", icon: Palette },
  { value: "purchase", label: "Purchase Artwork", icon: ShoppingBag },
  { value: "party-event", label: "Private Party/Event", icon: Users },
  { value: "general", label: "General Question", icon: MessageCircle }
];

export default function ContactForm() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    inquiryType: '',
    subject: '',
    message: '',
    preferredContact: 'email',
    bestTimeToCall: '',
    agreeToContact: false
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setShowConfirmation(true);
  };

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  if (showConfirmation) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
          <h3 className="text-2xl font-semibold text-gray-900 mb-2">Message Sent!</h3>
          <p className="text-gray-600 mb-6">
            Thank you for reaching out! I'll get back to you within 24 hours.
          </p>
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6 text-left">
            <h4 className="font-medium text-green-900 mb-2">What happens next?</h4>
            <ul className="space-y-1 text-sm text-green-700">
              <li>• I'll review your message personally</li>
              <li>• You'll receive a detailed response within 24 hours</li>
              <li>• If you requested a call, I'll reach out during your preferred time</li>
              <li>• For booking inquiries, I'll check availability and send options</li>
            </ul>
          </div>
          <Button onClick={() => setShowConfirmation(false)}>
            Send Another Message
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MessageCircle className="h-5 w-5" />
          Send Me a Message
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="firstName">First Name *</Label>
              <Input
                id="firstName"
                value={formData.firstName}
                onChange={(e) => handleInputChange('firstName', e.target.value)}
                required
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="lastName">Last Name *</Label>
              <Input
                id="lastName"
                value={formData.lastName}
                onChange={(e) => handleInputChange('lastName', e.target.value)}
                required
                className="mt-1"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="email">Email Address *</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                required
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                className="mt-1"
              />
            </div>
          </div>

          {/* Inquiry Type */}
          <div>
            <Label htmlFor="inquiryType">What can I help you with? *</Label>
            <Select value={formData.inquiryType} onValueChange={(value) => handleInputChange('inquiryType', value)}>
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Select the type of inquiry" />
              </SelectTrigger>
              <SelectContent>
                {inquiryTypes.map((type) => {
                  const IconComponent = type.icon;
                  return (
                    <SelectItem key={type.value} value={type.value}>
                      <div className="flex items-center gap-2">
                        <IconComponent className="h-4 w-4" />
                        {type.label}
                      </div>
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
          </div>

          {/* Subject */}
          <div>
            <Label htmlFor="subject">Subject *</Label>
            <Input
              id="subject"
              value={formData.subject}
              onChange={(e) => handleInputChange('subject', e.target.value)}
              placeholder="Brief description of your inquiry"
              required
              className="mt-1"
            />
          </div>

          {/* Message */}
          <div>
            <Label htmlFor="message">Message *</Label>
            <Textarea
              id="message"
              value={formData.message}
              onChange={(e) => handleInputChange('message', e.target.value)}
              placeholder="Please provide details about your inquiry. The more information you share, the better I can help you!"
              required
              className="mt-1"
              rows={6}
            />
          </div>

          {/* Contact Preferences */}
          <div className="border-t pt-6">
            <h4 className="font-medium text-gray-900 mb-4">Contact Preferences</h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="preferredContact">Preferred Contact Method</Label>
                <Select value={formData.preferredContact} onValueChange={(value) => handleInputChange('preferredContact', value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="email">Email</SelectItem>
                    <SelectItem value="phone">Phone Call</SelectItem>
                    <SelectItem value="text">Text Message</SelectItem>
                    <SelectItem value="either">Either Email or Phone</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {(formData.preferredContact === 'phone' || formData.preferredContact === 'either') && (
                <div>
                  <Label htmlFor="bestTimeToCall">Best Time to Call</Label>
                  <Select value={formData.bestTimeToCall} onValueChange={(value) => handleInputChange('bestTimeToCall', value)}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select preferred time" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="morning">Morning (9AM - 12PM)</SelectItem>
                      <SelectItem value="afternoon">Afternoon (12PM - 5PM)</SelectItem>
                      <SelectItem value="evening">Evening (5PM - 8PM)</SelectItem>
                      <SelectItem value="weekends">Weekends</SelectItem>
                      <SelectItem value="anytime">Anytime</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}
            </div>
          </div>

          {/* Quick Response Info */}
          {formData.inquiryType && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h5 className="font-medium text-blue-900 mb-2">
                {inquiryTypes.find(t => t.value === formData.inquiryType)?.label} - What to Expect
              </h5>
              <div className="text-sm text-blue-800">
                {formData.inquiryType === 'class-booking' && (
                  <p>I'll check availability for your preferred dates and send you booking options with pricing details.</p>
                )}
                {formData.inquiryType === 'commission' && (
                  <p>I'll discuss your vision, timeline, and provide a detailed quote for your custom artwork.</p>
                )}
                {formData.inquiryType === 'purchase' && (
                  <p>I'll provide information about available pieces, shipping options, and payment methods.</p>
                )}
                {formData.inquiryType === 'party-event' && (
                  <p>I'll send you package options, pricing, and help plan the perfect creative event for your group.</p>
                )}
                {formData.inquiryType === 'general' && (
                  <p>I'll answer your questions and provide any additional information you need.</p>
                )}
              </div>
            </div>
          )}

          {/* Terms */}
          <div className="flex items-start space-x-3">
            <Checkbox
              id="agreeToContact"
              checked={formData.agreeToContact}
              onCheckedChange={(checked) => handleInputChange('agreeToContact', checked as boolean)}
              className="mt-1"
            />
            <Label htmlFor="agreeToContact" className="text-sm leading-relaxed">
              I agree to be contacted via the method specified above regarding my inquiry.
              I understand that Ashm ARTorium will not share my information with third parties.
            </Label>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={!formData.agreeToContact || isSubmitting}
            className="w-full"
            size="lg"
          >
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Sending Message...
              </>
            ) : (
              <>
                <Send className="h-4 w-4 mr-2" />
                Send Message
              </>
            )}
          </Button>

          <p className="text-sm text-gray-500 text-center">
            Typically responds within 24 hours • All inquiries are personally handled by Ashm
          </p>
        </form>
      </CardContent>
    </Card>
  );
}
