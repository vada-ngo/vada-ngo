import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Heart, Leaf, Users, BookOpen, Handshake } from "lucide-react";

export default function VADAWebsite() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-800">
      {/* Header */}
      <header className="bg-green-700 text-white shadow-md">
        <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
          <h1 className="text-2xl font-bold">Voluntary Action for Development Association</h1>
          <nav className="hidden md:flex space-x-6">
            <a href="#about" className="hover:text-yellow-300">About</a>
            <a href="#programs" className="hover:text-yellow-300">Programs</a>
            <a href="#impact" className="hover:text-yellow-300">Impact</a>
            <a href="#donate" className="hover:text-yellow-300">Donate & Volunteer</a>
            <a href="#contact" className="hover:text-yellow-300">Contact</a>
          </nav>
          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            ☰
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-green-800 p-4 space-y-2">
            <a href="#about" className="block hover:text-yellow-300">About</a>
            <a href="#programs" className="block hover:text-yellow-300">Programs</a>
            <a href="#impact" className="block hover:text-yellow-300">Impact</a>
            <a href="#donate" className="block hover:text-yellow-300">Donate & Volunteer</a>
            <a href="#contact" className="block hover:text-yellow-300">Contact</a>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="bg-green-100 text-center py-20 px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-bold text-green-800"
        >
          Building Sustainable Communities Together
        </motion.h2>
        <p className="mt-4 text-lg text-gray-700 max-w-2xl mx-auto">
          Voluntary Action for Development Association (VADA) has been serving communities for over 8 years with initiatives in health, education, women empowerment, and sustainable rural livelihoods.
        </p>
        <Button className="mt-6 bg-green-700 hover:bg-green-800">Get Involved</Button>
      </section>

      {/* About Section */}
      <section id="about" className="max-w-6xl mx-auto py-16 px-4">
        <h3 className="text-3xl font-semibold text-green-800 mb-6">About Us</h3>
        <p className="text-lg text-gray-700 leading-relaxed">
          Voluntary Action for Development Association (VADA) is a grassroots NGO committed to creating lasting change in rural and underserved communities. We focus on empowering individuals through health awareness, education, organic farming, and women-led development initiatives. Our mission is to foster sustainable and inclusive growth by harnessing local potential.
        </p>
      </section>

      {/* Programs Section */}
      <section id="programs" className="bg-gray-100 py-16 px-4">
        <h3 className="text-3xl font-semibold text-center text-green-800 mb-10">Our Programs</h3>
        <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">
          <Card className="shadow-lg rounded-2xl">
            <CardContent className="p-6 text-center">
              <Leaf className="w-12 h-12 text-green-600 mx-auto" />
              <h4 className="mt-4 text-xl font-bold">Organic Farming</h4>
              <p className="mt-2 text-gray-600">Promoting Baadi/Wadi models, kitchen gardens, and sustainable agriculture for food security and income.</p>
            </CardContent>
          </Card>
          <Card className="shadow-lg rounded-2xl">
            <CardContent className="p-6 text-center">
              <Heart className="w-12 h-12 text-red-500 mx-auto" />
              <h4 className="mt-4 text-xl font-bold">Health Awareness</h4>
              <p className="mt-2 text-gray-600">Campaigns on tobacco/alcohol prevention, maternal health, nutrition, and community well-being.</p>
            </CardContent>
          </Card>
          <Card className="shadow-lg rounded-2xl">
            <CardContent className="p-6 text-center">
              <Users className="w-12 h-12 text-blue-600 mx-auto" />
              <h4 className="mt-4 text-xl font-bold">Women Empowerment</h4>
              <p className="mt-2 text-gray-600">Supporting SHGs, livelihoods, and enhancing digital & financial literacy for rural women.</p>
            </CardContent>
          </Card>
          <Card className="shadow-lg rounded-2xl">
            <CardContent className="p-6 text-center">
              <BookOpen className="w-12 h-12 text-purple-600 mx-auto" />
              <h4 className="mt-4 text-xl font-bold">Education</h4>
              <p className="mt-2 text-gray-600">Providing learning support, digital classrooms, and scholarships to underserved children.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Impact Section */}
      <section id="impact" className="max-w-6xl mx-auto py-16 px-4 text-center">
        <h3 className="text-3xl font-semibold text-green-800 mb-6">Our Impact</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <h4 className="text-4xl font-bold text-green-700">15,000+</h4>
            <p className="text-gray-600">Community members sensitized on health and nutrition</p>
          </div>
          <div>
            <h4 className="text-4xl font-bold text-green-700">800+</h4>
            <p className="text-gray-600">Kitchen gardens and orchards established</p>
          </div>
          <div>
            <h4 className="text-4xl font-bold text-green-700">300+</h4>
            <p className="text-gray-600">Women SHGs promoted and supported</p>
          </div>
        </div>
      </section>

      {/* Donate & Volunteer Section */}
      <section id="donate" className="bg-yellow-100 py-16 px-4">
        <h3 className="text-3xl font-semibold text-center text-green-800 mb-6">Donate & Volunteer</h3>
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
          <Card className="shadow-lg rounded-2xl">
            <CardContent className="p-6 text-center">
              <Handshake className="w-12 h-12 text-green-700 mx-auto" />
              <h4 className="mt-4 text-xl font-bold">Make a Donation</h4>
              <p className="mt-2 text-gray-700">Your contribution helps us expand our programs and reach more families in need. Every donation makes a difference.</p>
              <Button className="mt-4 bg-green-700 hover:bg-green-800">Donate Now</Button>
            </CardContent>
          </Card>
          <Card className="shadow-lg rounded-2xl">
            <CardContent className="p-6 text-center">
              <Users className="w-12 h-12 text-blue-700 mx-auto" />
              <h4 className="mt-4 text-xl font-bold">Become a Volunteer</h4>
              <p className="mt-2 text-gray-700">Join our mission by volunteering in programs like health awareness, women empowerment, and education support.</p>
              <Button className="mt-4 bg-blue-600 hover:bg-blue-700">Sign Up</Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-green-700 text-white py-16 px-4">
        <h3 className="text-3xl font-semibold text-center mb-6">Contact Us</h3>
        <div className="max-w-4xl mx-auto text-center">
          <p>Email: contact@vada.org</p>
          <p>Phone: +91-XXXXXXXXXX</p>
          <p>Address: [Your NGO Address, District, State]</p>
          <Button className="mt-6 bg-yellow-400 hover:bg-yellow-500 text-black">Donate Now</Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-green-900 text-gray-300 py-6 text-center text-sm">
        © {new Date().getFullYear()} Voluntary Action for Development Association. All Rights Reserved.
      </footer>
    </div>
  );
}
