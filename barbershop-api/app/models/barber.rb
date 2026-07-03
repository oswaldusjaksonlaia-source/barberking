class Barber < ApplicationRecord
  has_many :bookings
  has_many :testimonials

  validates :name, presence: true
  validates :slug, presence: true, uniqueness: true
  validates :rating, numericality: {
    greater_than_or_equal_to: 1,
    less_than_or_equal_to: 5
  }

  before_validation :generate_slug, if: -> { slug.blank? && name.present? }

  scope :available, -> { where(available: true) }
  scope :ordered,   -> { order(:name) }

  def booked_slots_for(date)
    bookings
      .where(booking_date: date)
      .where.not(status: "cancelled")
      .pluck(:booking_time)
      .map { |t| t.strftime("%H:%M") }
  end

  private

  def generate_slug
    self.slug = name.downcase.gsub(/\s+/, "-").gsub(/[^a-z0-9\-]/, "")
  end
end
