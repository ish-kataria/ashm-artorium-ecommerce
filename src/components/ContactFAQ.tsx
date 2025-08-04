"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronUp, HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "How do I book a class?",
    answer: "You can book a class through our online booking system by clicking 'Book Classes' in the navigation menu. You can also call me directly at (763) 607-7480 or send an email. I'll help you find the perfect class for your schedule and skill level."
  },
  {
    question: "What should I bring to class?",
    answer: "Nothing! All art supplies, materials, and aprons are provided. Just bring yourself and a willingness to create. I recommend wearing clothes you don't mind getting a little paint on, though we do provide aprons for protection."
  },
  {
    question: "Do you offer private lessons?",
    answer: "Yes! I offer private one-on-one lessons and small group sessions. Private lessons can be customized to your specific interests and skill level. Contact me to discuss scheduling and pricing for private instruction."
  },
  {
    question: "Can I commission a custom artwork?",
    answer: "Absolutely! I love creating custom pieces. Commission work typically takes 2-6 weeks depending on size and complexity. I'll work with you to understand your vision, provide sketches for approval, and keep you updated throughout the process."
  },
  {
    question: "What's your cancellation policy?",
    answer: "For classes: 24-hour notice required for full refund. For private events: 48-hour notice required. I understand things come up, so please don't hesitate to call if you need to reschedule - I'm always happy to work with you to find a solution."
  },
  {
    question: "Are your classes suitable for beginners?",
    answer: "Yes! Most of my classes are designed for all skill levels, including complete beginners. I provide step-by-step guidance and adapt my instruction to each person's experience level. Everyone creates at their own pace in a supportive environment."
  },
  {
    question: "Do you have classes for children?",
    answer: "Yes! I offer weekly art classes for different age groups: Little Artists (ages 4-6), Creative Canvas Adventures (ages 6-10), and Mixed Media Masters (ages 11-16). I also host birthday parties and summer camps."
  },
  {
    question: "How much do classes cost?",
    answer: "Class prices vary by type and duration: Kids classes range from $25-40 per session, adult classes are typically $45-55, and private parties start at $280. All materials are included in the price. Check the booking page for current pricing."
  },
  {
    question: "Is parking available?",
    answer: "Yes! Free parking is available on-site. The studio is also wheelchair accessible, and I'm happy to accommodate any special needs - just let me know when you book."
  },
  {
    question: "What if I'm not happy with my artwork?",
    answer: "Art is a journey, not a destination! I'm here to guide and support you throughout the process. If you're not satisfied with your piece, we can work together to improve it or start fresh. The goal is for you to enjoy the creative process and feel proud of what you create."
  }
];

export default function ContactFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <HelpCircle className="h-5 w-5" />
          Frequently Asked Questions
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-gray-200 rounded-lg">
              <Button
                variant="ghost"
                onClick={() => toggleFAQ(index)}
                className="w-full justify-between p-4 h-auto text-left font-medium text-gray-900 hover:bg-gray-50"
              >
                <span className="pr-4">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="h-4 w-4 flex-shrink-0" />
                ) : (
                  <ChevronDown className="h-4 w-4 flex-shrink-0" />
                )}
              </Button>

              {openIndex === index && (
                <div className="px-4 pb-4">
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <h4 className="font-medium text-gray-900 mb-2">Still have questions?</h4>
          <p className="text-sm text-gray-600 mb-3">
            Don't see your question here? I'm always happy to help! Send me a message using the contact form above, or give me a call.
          </p>
          <div className="text-sm text-gray-500">
            <p>📞 (763) 607-7480</p>
            <p>📧 ashmverma@gmail.com</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
