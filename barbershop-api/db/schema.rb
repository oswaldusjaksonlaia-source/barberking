# This file is auto-generated from the current state of the database. Instead
# of editing this file, please use the migrations feature of Active Record to
# incrementally modify your database, and then regenerate this schema definition.
#
# This file is the source Rails uses to define your schema when running `bin/rails
# db:schema:load`. When creating a new database, `bin/rails db:schema:load` tends to
# be faster and is potentially less error prone than running all of your
# migrations from scratch. Old migrations may fail to apply correctly if those
# migrations use external dependencies or application code.
#
# It's strongly recommended that you check this file into your version control system.

ActiveRecord::Schema[8.1].define(version: 2026_05_09_203351) do
  # These are extensions that must be enabled in order to support this database
  enable_extension "pg_catalog.plpgsql"

  create_table "barbers", force: :cascade do |t|
    t.boolean "available", default: true
    t.text "bio"
    t.datetime "created_at", null: false
    t.integer "experience_years", default: 1
    t.string "image_url"
    t.string "instagram"
    t.string "name", null: false
    t.decimal "rating", precision: 3, scale: 2, default: "5.0"
    t.integer "review_count", default: 0
    t.string "role"
    t.string "slug", null: false
    t.string "specialty", default: [], array: true
    t.datetime "updated_at", null: false
    t.index ["slug"], name: "index_barbers_on_slug", unique: true
  end

  create_table "bookings", force: :cascade do |t|
    t.bigint "barber_id", null: false
    t.date "booking_date", null: false
    t.time "booking_time", null: false
    t.datetime "cancelled_at"
    t.string "confirmation_code", null: false
    t.datetime "created_at", null: false
    t.text "notes"
    t.bigint "service_id", null: false
    t.string "status", default: "confirmed"
    t.integer "total_price", null: false
    t.datetime "updated_at", null: false
    t.bigint "user_id", null: false
    t.index ["barber_id", "booking_date", "booking_time"], name: "idx_unique_barber_slot", unique: true
    t.index ["barber_id"], name: "index_bookings_on_barber_id"
    t.index ["confirmation_code"], name: "index_bookings_on_confirmation_code", unique: true
    t.index ["service_id"], name: "index_bookings_on_service_id"
    t.index ["user_id"], name: "index_bookings_on_user_id"
  end

  create_table "services", force: :cascade do |t|
    t.boolean "active", default: true
    t.string "category", null: false
    t.datetime "created_at", null: false
    t.text "description"
    t.integer "duration", null: false
    t.string "image_url"
    t.string "name", null: false
    t.boolean "popular", default: false
    t.integer "price", null: false
    t.string "slug", null: false
    t.integer "sort_order", default: 0
    t.datetime "updated_at", null: false
    t.index ["slug"], name: "index_services_on_slug", unique: true
  end

  create_table "testimonials", force: :cascade do |t|
    t.boolean "approved", default: false
    t.bigint "barber_id", null: false
    t.text "comment", null: false
    t.datetime "created_at", null: false
    t.integer "rating", null: false
    t.bigint "service_id", null: false
    t.datetime "updated_at", null: false
    t.bigint "user_id", null: false
    t.index ["barber_id"], name: "index_testimonials_on_barber_id"
    t.index ["service_id"], name: "index_testimonials_on_service_id"
    t.index ["user_id"], name: "index_testimonials_on_user_id"
  end

  create_table "users", force: :cascade do |t|
    t.boolean "active", default: true
    t.datetime "created_at", null: false
    t.string "email", null: false
    t.string "name", null: false
    t.string "password_digest", null: false
    t.string "phone", null: false
    t.string "role", default: "customer"
    t.datetime "updated_at", null: false
    t.index ["email"], name: "index_users_on_email", unique: true
  end

  add_foreign_key "bookings", "barbers"
  add_foreign_key "bookings", "services"
  add_foreign_key "bookings", "users"
  add_foreign_key "testimonials", "barbers"
  add_foreign_key "testimonials", "services"
  add_foreign_key "testimonials", "users"
end
