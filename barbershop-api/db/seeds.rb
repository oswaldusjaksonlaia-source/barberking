puts "🌱 Seeding database..."

Booking.destroy_all
Barber.destroy_all
Service.destroy_all
User.destroy_all

# Users
admin = User.create!(
  name:     "Admin Blades",
  email:    "admin@bladesandco.id",
  phone:    "+6281234567890",
  password: "Admin123!",
  password_confirmation: "Admin123!",
  role:     "admin"
)

customer = User.create!(
  name:     "Budi Santoso",
  email:    "budi@gmail.com",
  phone:    "+6281234567891",
  password: "Customer123!",
  password_confirmation: "Customer123!",
  role:     "customer"
)

puts "✅ Users created"

# Services
services = [
  { name: "Classic Cut",   category: "haircut",   price: 85000,  duration: 45,  popular: true },
  { name: "Skin Fade",     category: "haircut",   price: 100000, duration: 60,  popular: true },
  { name: "Beard Sculpt",  category: "beard",     price: 75000,  duration: 30,  popular: false },
  { name: "Royal Shave",   category: "beard",     price: 120000, duration: 45,  popular: true },
  { name: "Hair Color",    category: "color",     price: 200000, duration: 90,  popular: false },
  { name: "Head Spa",      category: "treatment", price: 150000, duration: 60,  popular: false },
  { name: "Cut + Beard",   category: "package",   price: 145000, duration: 75,  popular: true },
  { name: "Full Grooming", category: "package",   price: 300000, duration: 120, popular: false },
].map { |s| Service.create!(s) }

puts "✅ #{services.count} services created"

# Barbers
barbers = [
  {
    name: "Walld", role: "Master Barber",
    experience_years: 8, rating: 4.9, review_count: 312,
    specialty: ["Skin Fade", "Classic Cut"], available: true,
    image_url: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    name: "Kang Mael", role: "Senior Barber",
    experience_years: 5, rating: 4.8, review_count: 198,
    specialty: ["Royal Shave", "Classic Cut"], available: true,
    image_url: "https://randomuser.me/api/portraits/men/45.jpg"
  },
  {
    name: "Bang Dame", role: "Barber & Colorist",
    experience_years: 6, rating: 4.7, review_count: 245,
    specialty: ["Hair Color", "Skin Fade"], available: false,
    image_url: "https://randomuser.me/api/portraits/men/67.jpg"
  },
  {
    name: "Pak Rambe", role: "Junior Barber",
    experience_years: 2, rating: 4.6, review_count: 87,
    specialty: ["Classic Cut", "Beard Sculpt"], available: true,
    image_url: "https://randomuser.me/api/portraits/men/23.jpg"
  },
].map { |b| Barber.create!(b) }

puts "✅ #{barbers.count} barbers created"

# Sample booking
Booking.create!(
  user:    customer,
  service: services.first,
  barber:  barbers.first,
  booking_date: Date.today + 2,
  booking_time: "10:00",
  notes:   "Tolong sesuai referensi foto ya"
)

puts "✅ Sample booking created"
puts "\n🎉 Seeding selesai!"
puts "   Admin    : admin@bladesandco.id / Admin123!"
puts "   Customer : budi@gmail.com / Customer123!"
