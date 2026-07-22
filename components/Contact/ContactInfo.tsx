"use client";

import {
  MapPin,
  Phone,
  Mail,
  Clock,
} from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    title: "Office Address",
    value: "Bangalore, Karnataka, India",
    description: "Visit our corporate office.",
  },
  {
    icon: Phone,
    title: "Call Us",
    value: "+91 99999 99999",
    description: "Mon - Sat | 9:30 AM - 6:30 PM",
  },
  {
    icon: Mail,
    title: "Email Us",
    value: "info@hagnous.com",
    description: "We'll reply within 24 hours.",
  },
  {
    icon: Clock,
    title: "Working Hours",
    value: "Monday - Saturday",
    description: "09:30 AM - 06:30 PM",
  },
];

export default function ContactInfo() {
  return (
    <section className="bg-white py-20">

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {contactInfo.map((item) => {

            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="
                  group
                  rounded-[28px]
                  border
                  border-slate-200
                  bg-white
                  p-8
                  shadow-lg
                  transition-all
                  duration-500
                  hover:-translate-y-2
                  hover:shadow-2xl
                "
              >

                <div
                  className="
                    flex
                    h-16
                    w-16
                    items-center
                    justify-center
                    rounded-2xl
                    bg-gradient-to-br
                    from-teal-600
                    to-cyan-600
                    text-white
                  "
                >

                  <Icon size={30} />

                </div>

                <h3 className="mt-8 text-xl font-bold text-slate-900">

                  {item.title}

                </h3>

                <p className="mt-3 font-semibold text-teal-700">

                  {item.value}

                </p>

                <p className="mt-3 leading-7 text-slate-500">

                  {item.description}

                </p>

              </div>
            );

          })}

        </div>

      </div>

    </section>
  );
}