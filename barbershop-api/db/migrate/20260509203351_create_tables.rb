class CreateTables < ActiveRecord::Migration[8.1]
  def change
    create_table :users do |t|
      t.string  :name,            null: false
      t.string  :email,           null: false
      t.string  :phone,           null: false
      t.string  :password_digest, null: false
      t.string  :role,            default: "customer"
      t.boolean :active,          default: true
      t.timestamps
    end
    add_index :users, :email, unique: true

    create_table :services do |t|
      t.string  :name,        null: false
      t.string  :slug,        null: false
      t.text    :description
      t.integer :price,       null: false
      t.integer :duration,    null: false
      t.string  :category,    null: false
      t.boolean :popular,     default: false
      t.boolean :active,      default: true
      t.string  :image_url
      t.integer :sort_order,  default: 0
      t.timestamps
    end
    add_index :services, :slug, unique: true

    create_table :barbers do |t|
      t.string  :name,             null: false
      t.string  :slug,             null: false
      t.string  :role
      t.text    :bio
      t.integer :experience_years, default: 1
      t.decimal :rating,           precision: 3, scale: 2, default: 5.0
      t.integer :review_count,     default: 0
      t.boolean :available,        default: true
      t.string  :image_url
      t.string  :instagram
      t.string  :specialty,        array: true, default: []
      t.timestamps
    end
    add_index :barbers, :slug, unique: true

    create_table :bookings do |t|
      t.references :user,    null: false, foreign_key: true
      t.references :service, null: false, foreign_key: true
      t.references :barber,  null: false, foreign_key: true
      t.date    :booking_date,      null: false
      t.time    :booking_time,      null: false
      t.string  :status,            default: "confirmed"
      t.text    :notes
      t.integer :total_price,       null: false
      t.string  :confirmation_code, null: false
      t.datetime :cancelled_at
      t.timestamps
    end
    add_index :bookings, :confirmation_code, unique: true
    add_index :bookings, [:barber_id, :booking_date, :booking_time],
              unique: true, name: "idx_unique_barber_slot"

    create_table :testimonials do |t|
      t.references :user,    null: false, foreign_key: true
      t.references :barber,  null: false, foreign_key: true
      t.references :service, null: false, foreign_key: true
      t.integer :rating,  null: false
      t.text    :comment, null: false
      t.boolean :approved, default: false
      t.timestamps
    end
  end
end