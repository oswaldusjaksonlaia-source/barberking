class User < ApplicationRecord
  has_secure_password

  has_many :bookings, dependent: :destroy
  has_many :testimonials, dependent: :destroy

  validates :name,  presence: true
  validates :email, presence: true, uniqueness: { case_sensitive: false },
                    format: { with: URI::MailTo::EMAIL_REGEXP }
  validates :phone, presence: true
  validates :role,  inclusion: { in: %w[customer admin] }

  normalizes :email, with: -> e { e.strip.downcase }

  scope :active,    -> { where(active: true) }
  scope :customers, -> { where(role: "customer") }
  scope :admins,    -> { where(role: "admin") }
end
